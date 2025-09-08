import React from 'react';
import HeroSection from '@/components/HeroSection';
import MenuSection from '@/components/MenuSection';
import type { UseLandingState } from '../hooks/useLandingState';

type Props = {
  state: UseLandingState;
};

export const LandingMain: React.FC<Props> = ({ state }) => {
  const { data, actions } = state;
  return (
    <main className="relative z-10">
      <HeroSection selectedTown={data.selectedTown} deliveryFee={0} isDeliveryFeeEnabled={true} />

      <MenuSection
        dishes={data.dishes}
        restaurants={data.restaurants}
        selectedTown={data.selectedTown}
        getAvailableRestaurantsForDish={actions.getAvailableRestaurantsForDish}
        getDishPrice={(restaurantId: string) => actions.getDishPrice('' as any, restaurantId)}
        onAddToCart={() => {}}
        onCustomOrder={() => {}}
      />
    </main>
  );
};
