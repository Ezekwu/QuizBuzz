import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  'outline-none whitespace-nowrap  w-fit flex items-center justify-center cursor-pointer gap-2 font-black transition-all duration-100 ease-in-out disabled:cursor-not-allowed disabled:opacity-50 text-base',
  {
    variants: {
      variant: {
        primary: 'bg-amber-600 text-white shadow-[0_4px_0_0_#92400e] hover:shadow-[0_4px_0_0_rgba(146,64,14,0.8)]',
        secondary: 'bg-[#fcd9b6] text-amber-700 shadow-[0_4px_0_0_#d07740] hover:shadow-[0_4px_0_0_rgba(146,64,14,0.6)]',
        outline: 'border-4 border-amber-800 bg-transparent text-amber-800 shadow-[0_4px_0_0_rgba(146,64,14,0.3)] hover:bg-amber-50',
        ghost: 'bg-transparent text-amber-700  hover:text-amber-800',
        black: 'bg-black text-white shadow-[0_4px_0_0_rgba(0,0,0,0.5)] hover:shadow-[0_4px_0_0_rgba(0,0,0,0.3)]',
      },
      size: {
        lg: 'h-[58px] px-8 text-xl',
        md: 'h-[48px] px-6 text-base',
        sm: 'h-[40px] px-4 text-sm',
      },
      borderRadius: {
        none: 'rounded-none',
        sm: 'rounded-lg',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
        full: 'rounded-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      borderRadius: '2xl',
    },
  }
);
