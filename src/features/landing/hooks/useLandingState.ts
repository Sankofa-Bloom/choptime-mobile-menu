import { useCallback, useMemo, useState, useEffect } from 'react';
import { Restaurant, Dish, OrderItem, CustomOrderItem } from '@/types/restaurant';
import { useChopTymData } from '@/hooks/useChopTymData';

export const useLandingState = () => {
  const [selectedTown, setSelectedTown] = useState('');
  const [cart, setCart] = useState<(OrderItem | CustomOrderItem)[]>([]);

  const { dishes, restaurants, restaurantMenus, loading, error, refetchForTown } =
    useChopTymData(selectedTown);

  useEffect(() => {
    const savedTown = localStorage.getItem('choptym-town');
    if (savedTown) {
      setSelectedTown(savedTown);
      refetchForTown(savedTown);
    }
  }, [refetchForTown]);

  const calculateSubtotal = useCallback(() => {
    return cart.reduce((sum, item) => {
      return sum + ('dish' in item ? item.price : item.estimatedPrice) * item.quantity;
    }, 0);
  }, [cart]);

  const subtotal = useMemo(() => calculateSubtotal(), [calculateSubtotal]);
  const cartItemCount = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);

  const handleTownChange = useCallback(
    (town: string) => {
      setSelectedTown(town);
      localStorage.setItem('choptym-town', town);
      setCart([]);
      refetchForTown(town);
    },
    [refetchForTown],
  );

  const getAvailableRestaurantsForDish = useCallback(
    (dishId: string): Restaurant[] => {
      return restaurants.filter((restaurant) =>
        restaurantMenus.some(
          (menu) => menu.dish_id === dishId && menu.restaurant_id === restaurant.id,
        ),
      );
    },
    [restaurants, restaurantMenus],
  );

  const getDishPrice = useCallback(
    (dishId: string, restaurantId: string): number => {
      const menu = restaurantMenus.find(
        (m) => m.dish_id === dishId && m.restaurant_id === restaurantId,
      );
      return menu?.price || 0;
    },
    [restaurantMenus],
  );

  const addToCart = useCallback((dish: Dish, restaurant: Restaurant, price: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) =>
          'dish' in item && item.dish.id === dish.id && item.restaurant.id === restaurant.id,
      );

      if (existingItem && 'dish' in existingItem) {
        return prevCart.map((item) => {
          if ('dish' in item && item.dish.id === dish.id && item.restaurant.id === restaurant.id) {
            return { ...item, quantity: item.quantity + 1 };
          }
          return item;
        });
      }

      const newItem: OrderItem = { dish, restaurant, quantity: 1, price };
      return [...prevCart, newItem];
    });
  }, []);

  return {
    ui: { loading, error },
    data: { dishes, restaurants, restaurantMenus, cart, subtotal, cartItemCount, selectedTown },
    actions: { setCart, handleTownChange, addToCart, getAvailableRestaurantsForDish, getDishPrice },
  };
};

export type UseLandingState = ReturnType<typeof useLandingState>;
