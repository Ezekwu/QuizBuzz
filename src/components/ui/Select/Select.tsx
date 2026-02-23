import * as RadixSelect from '@radix-ui/react-select';
import { ChevronDown } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { BaseSelectProps } from './types';

export function Select({
  className,
  options,
  placeHolder,
  onChange,
  value,
  name,
  prefixNode,
  hideIcon,
  disabled,
}: BaseSelectProps) {
  return (
    <RadixSelect.Root value={value} onValueChange={onChange} disabled={disabled}>
      <RadixSelect.Trigger
        name={name}
        className={cn(
          'outline-none cursor-pointer px-4 relative flex justify-between items-center gap-1 flex-1 w-full border border-[#EFDCCB] bg-white h-[58px] rounded-2xl text-black font-medium shadow-[0_2px_0_0_#EFDCCB] transition-all duration-100 ease-in-out data-[state=open]:border-[#78350f] data-[state=open]:shadow-[0_2px_0_0_#78350f]',
          { 'cursor-not-allowed opacity-70 text-amber-800/40': disabled },
          className
        )}
      >
        {prefixNode && <span className="flex items-center">{prefixNode}</span>}
        <div className="flex-1 text-left">
          <RadixSelect.Value
            placeholder={
              <span className="text-amber-800/40 text-sm font-medium">
                {placeHolder}
              </span>
            }
          />
        </div>
        {!hideIcon && (
          <RadixSelect.Icon>
            <ChevronDown className="h-5 w-5 text-amber-900/40" />
          </RadixSelect.Icon>
        )}
      </RadixSelect.Trigger>

      <RadixSelect.Portal >
        <RadixSelect.Content
          position="popper"
          sideOffset={8}
          className="rounded-2xl border border-[#EFDCCB] bg-white shadow-xl z-9999 overflow-hidden p-1 min-w-(--radix-select-trigger-width) w-(--radix-select-trigger-width) animate-in fade-in zoom-in-95 duration-100"
        >
          <RadixSelect.Viewport className="p-1 w-full">
            {options.map((option, index) => (
              <RadixSelect.Item
                key={index}
                value={option.value}
                className={cn(
                  'relative flex items-center px-8 py-3 w-full text-sm font-medium text-amber-900 cursor-pointer select-none outline-none focus:bg-amber-50 focus:text-amber-950 transition-colors duration-100',
                  {
                    'border-t border-[#EFDCCB]/30': index > 0,
                  }
                )}
              >
                <RadixSelect.ItemText>{option.label}</RadixSelect.ItemText>
              </RadixSelect.Item>
            ))}
          </RadixSelect.Viewport>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
  );
}
