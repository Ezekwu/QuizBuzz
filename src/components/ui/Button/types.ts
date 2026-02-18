import type { ButtonHTMLAttributes, ReactNode } from 'react';

type BtnVariants = 'primary' | 'secondary' | 'outline' | 'ghost' | 'black';
type RadiusVariants = 'none' | 'sm' | 'xl' | '2xl' | 'full';
type SizeVariants = 'lg' | 'md' | 'sm';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: BtnVariants;
  size?: SizeVariants;
  borderRadius?: RadiusVariants;
  isFullWidth?: boolean;
  loading?: boolean;
  className?: string;
}

export const loaderVariantMap: Record<NonNullable<ButtonProps['variant']>, 'light' | 'dark' | 'primary'> = {
  primary: 'light',
  secondary: 'dark',
  outline: 'primary',
  ghost: 'primary',
  black: 'light',
};
