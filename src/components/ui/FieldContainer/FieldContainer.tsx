import { cn } from '@/lib/utils';
import type { FieldContainerProps } from './type';

export default function FieldContainer({
  children,
  error,
  label,
  id,
  className,
}: FieldContainerProps) {
  return (
    <div className={cn('text-left relative w-full', className)}>
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-amber-800  capitalize tracking-wider mb-2 block"
        >
          {label}
        </label>
      )}
      <div className={cn('relative flex gap-2 items-center w-full')}>
        {children}
      </div>
      {error && (
        <div className="text-red-600 font-bold text-sm mt-3 px-2 flex items-center gap-1 border-l-4 border-red-600">
         {error}
        </div>
      )}
    </div>
  );
}
