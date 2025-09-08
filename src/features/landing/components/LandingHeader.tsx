import React from 'react';
import Header from '@/components/Header';
import type { UseLandingState } from '../hooks/useLandingState';

type Props = {
  state: UseLandingState;
};

export const LandingHeader: React.FC<Props> = ({ state }) => {
  const { data, actions } = state;
  return (
    <Header
      selectedTown={data.selectedTown}
      cart={data.cart}
      cartItemCount={data.cartItemCount}
      onTownChange={() => actions.handleTownChange(data.selectedTown || '')}
      onCartClick={() => {}}
      showPWAPrompt={false}
      onInstallPWA={() => {}}
      onDismissPWA={() => {}}
    />
  );
};
