import { cva } from 'class-variance-authority';

export const LoaderVariants = cva('animate-spin', {
  variants: {
    variant: {
      light: 'text-white',
      dark: 'text-primary-900',
      primary: 'text-primary-500',
    },
  },
  defaultVariants: {
    variant: 'light',
  },
});
