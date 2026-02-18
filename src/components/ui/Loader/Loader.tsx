import { CgSpinner as Spinner } from 'react-icons/cg';

import { cn } from '@/lib/utils';

import type { LoaderProps } from './types';
import { LoaderVariants } from './styles';

export function Loader({ variant, className }: LoaderProps) {
  return <Spinner className={cn(LoaderVariants({ variant }), className)} />;
}
