import * as Switch from '@radix-ui/react-switch';
import { cn } from "@/lib/utils";
import type { ToggleSwitchProps } from "./types";

export function ToggleSwitch({ value, onChange, label }: ToggleSwitchProps) {
  return (
    <div className="flex items-center gap-3">
      <Switch.Root
        className="relative h-[24px] w-[44px] cursor-pointer rounded-full bg-[#f0e4cfda] data-[state=checked]:bg-[#efdec1] border border-[#e6c9b0] outline-none transition-colors duration-200"
        id="toggle-switch"
        checked={value}
        onCheckedChange={onChange}
      >
        <Switch.Thumb className="block h-[18px] w-[18px] translate-x-1 rounded-full bg-[#b1754a96] data-[state=checked]:bg-amber-700 shadow-md transition-transform duration-200 will-change-transform data-[state=checked]:translate-x-[22px]" />
      </Switch.Root>
      <label 
        htmlFor="toggle-switch" 
        className="text-amber-900 font-medium text-sm cursor-pointer select-none"
      >
        {label}
      </label>
    </div>
  )
}

