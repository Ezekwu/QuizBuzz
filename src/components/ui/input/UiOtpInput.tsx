import OtpInput from 'react-otp-input';
import { cn } from '@/lib/utils';

interface UiOtpInputProps {
  value: string;
  onChange: (value: string) => void;
  numInputs?: number;
  error?: string;
}

export default function UiOtpInput({ value, onChange, numInputs = 6, error }: UiOtpInputProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <OtpInput
        value={value}
        onChange={onChange}
        numInputs={numInputs}
        renderSeparator={<span className="mx-2 text-2xl font-black text-black">-</span>}
        containerStyle="flex justify-center"
        inputStyle=""
        renderInput={(props) => (
          <input
            {...props}
            className={cn(
              "w-12 h-16 text-center text-3xl font-black bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl outline-none focus:bg-yellow-100 transition-all",
              error ? "border-red-600 shadow-[4px_4px_0px_0px_rgba(220,38,38,1)]" : "border-black"
            )}
            style={{ width: '4rem' }}
          />
        )}
      />
      {error && (
        <div className="text-red-600 font-bold text-sm bg-red-50 border-2 border-red-600 px-4 py-2 rounded-lg shadow-[2px_2px_0px_0px_rgba(220,38,38,1)]">
          {error}
        </div>
      )}
    </div>
  );
}
