import * as RadixCheckbox from '@radix-ui/react-checkbox';
import { FaCheck } from 'react-icons/fa';
import { cn } from '@/lib/utils';
import type CheckboxProps from './types';

export function Checkbox({
  label,
  checked,
  onChange,
  disabled = false,
  className,
  labelClassName,
}: CheckboxProps) {
  return (
    <label
      className={cn('flex items-center gap-2 cursor-pointer', className)}
    >
      <RadixCheckbox.Root
        checked={checked}
        onCheckedChange={onChange}
        disabled={disabled}
        className={cn(
          'w-[18px] h-[18px] cursor-pointer flex items-center justify-center border border-[#EFDCCB] hover:border-[#e5bc97] rounded bg-white data-[state=checked]:bg-amber-700 data-[state=checked]:border-amber-700',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        <RadixCheckbox.Indicator className="text-white">
          <FaCheck className="text-xs" />
        </RadixCheckbox.Indicator>
      </RadixCheckbox.Root>
      {label && (
        <span className={cn('text-sm text-gray-800', labelClassName)}>
          {label}
        </span>
      )}
    </label>
  );
}
