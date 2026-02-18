import React from 'react';
import { buttonVariants } from './styles';
import { Loader } from '../Loader/Loader';
import type { ButtonProps } from './types';
import { cn } from '@/lib/utils';
import { loaderVariantMap } from './types';

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { children, variant, size, borderRadius, isFullWidth = false, loading, disabled = false, className, ...props },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          {
            'w-full': isFullWidth,
            'cursor-not-allowed opacity-70': disabled,
          },
          buttonVariants({ variant, size, borderRadius }),
          className
        )}
        disabled={disabled}
        {...props}
      >
        {loading ? <Loader className="text-2xl" variant={loaderVariantMap[variant!]} /> : children}
      </button>
    );
  }
);

Button.displayName = 'Button';
