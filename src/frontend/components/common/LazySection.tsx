import { Suspense } from 'react';
import type { ReactNode } from 'react';
import LoadingSpinner from './LoadingSpinner';

export default function LazySection({ children }: { children: ReactNode }) {
  return <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>;
}
