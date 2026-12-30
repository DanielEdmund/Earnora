'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import CinematicAuth from '@/components/cinematic/CinematicAuth';

/**
 * `/` opens straight into the Earnora cinematic auth animation.
 * There is no marketing landing screen before it any more.
 * Deep links such as `/?ref=CODE` and `/?mode=login` are still honoured.
 */
function Screen() {
  const params = useSearchParams();
  const ref = params.get('ref');

  return (
    <CinematicAuth
      initialMode={params.get('mode') === 'login' ? 'login' : 'register'}
      initialReferralCode={ref ? ref.toUpperCase() : ''}
    />
  );
}

export default function RootPage() {
  return (
    <Suspense fallback={null}>
      <Screen />
    </Suspense>
  );
}
