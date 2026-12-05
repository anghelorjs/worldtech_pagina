import { Suspense } from 'react';
import LoadingSpinner from './LoadingSpinner';

interface LazySectionProps<P extends object> {
  component: React.ComponentType<P>;
  props: P;
}

function LazySection<P extends object>({ component: Component, props }: LazySectionProps<P>) {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Component {...props} />
    </Suspense>
  );
};

export default LazySection;