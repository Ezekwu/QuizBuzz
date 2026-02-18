import { cn } from '@/lib/utils';

import type { BaseInputProps } from './types';

export  function Input({ className, ...props }: BaseInputProps) {
  return (
    <input
      {...props}
      className={cn(
        'outline-none relative flex items-center flex-1 w-full border border-[#EFDCCB] focus:border-[#78350f] focus:shadow-[0_2px_0_0_#78350f] shadow-[0_2px_0_0_#EFDCCB] bg-white h-[58px] rounded-2xl px-4 text-black font-medium transition-all  duration-100 ease-in-out placeholder:font-medium placeholder:text-amber-800/40 placeholder:text-sm',
        
        className
      )}
    />
  );
}
