import { Suspense } from 'react';
import FirebaseErrorBoundary from '@/components/FirebaseErrorBoundary';
import NumbercraftApp from '@/components/NumbercraftApp';
import { getLocalDateKey } from '@/lib/daily-challenge';

export default function HomePage() {
  return (
    <FirebaseErrorBoundary>
      <Suspense
        fallback={
          <div className="paper-grid flex min-h-screen items-center justify-center text-sm text-[#5A6572]">
            Loading Numbercraft Studio…
          </div>
        }
      >
        {/* Server date for the first render, so it matches the browser's hydration pass. */}
        <NumbercraftApp serverDateKey={getLocalDateKey()} />
      </Suspense>
    </FirebaseErrorBoundary>
  );
}
