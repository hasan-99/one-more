import { lazy, Suspense } from 'react';

import { SkeletonList } from '@/components/loading/Skeleton';
import { translations } from '@/i18n';
import { useAppPreferences } from '@/preferences/AppPreferencesProvider';

const PlayerOnboardingScreen = lazy(() =>
  import('./PlayerOnboarding').then((module) => ({ default: module.PlayerOnboarding })),
);

export function ProfileOnboardingRoute({ mode }: { mode?: 'create' | 'edit' }) {
  const { locale } = useAppPreferences();
  const copy = translations[locale];

  return (
    <Suspense fallback={<SkeletonList kind="detail" label={copy.profileLoading} />}>
      <PlayerOnboardingScreen mode={mode} />
    </Suspense>
  );
}
