import React from 'react';
import { LandingHeader } from './components/LandingHeader';
import { LandingMain } from './components/LandingMain';
import { LandingFooter } from './components/LandingFooter';
import { useLandingState } from './hooks/useLandingState';

const LandingPage: React.FC = () => {
  const state = useLandingState();

  if (state.ui.loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (state.ui.error) {
    return (
      <div className="min-h-screen flex items-center justify-center">{String(state.ui.error)}</div>
    );
  }

  return (
    <div className="min-h-screen bg-choptym-beige relative">
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 african-pattern"></div>
      </div>
      <LandingHeader state={state} />
      <LandingMain state={state} />
      <LandingFooter />
    </div>
  );
};

export default LandingPage;
