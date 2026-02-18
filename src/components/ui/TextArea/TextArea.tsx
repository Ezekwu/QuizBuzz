import { cn } from '@/lib/utils';
import type { BaseTextAreaProps } from './types';

export function TextArea({ className, ...props }: BaseTextAreaProps) {
  return (
    <textarea
      {...props}
      className={cn(
        'outline-none relative flex items-center flex-1 w-full border border-[#EFDCCB] focus:border-[#78350f] focus:shadow-[0_2px_0_0_#78350f] shadow-[0_2px_0_0_#EFDCCB] bg-white min-h-[150px] rounded-2xl px-4 py-3 text-black font-black transition-all duration-100 ease-in-out placeholder:font-medium placeholder:text-amber-800/40 placeholder:text-sm',
        className
      )}
    />
  );
}
