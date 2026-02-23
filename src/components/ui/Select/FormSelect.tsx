import { Controller } from 'react-hook-form';
import { Select } from './Select';
import { FieldContainer } from '../FieldContainer';
import type { FormSelectProps } from './types';

export function FormSelect({
  error,
  label,
  className,
  options,
  placeHolder,
  name,
  control,
  disabled,
  containerClassName,
}: FormSelectProps) {
  return (
    <FieldContainer label={label} error={error} className={containerClassName}>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            onChange={field.onChange}
            name={field.name}
            value={field.value}
            options={options}
            className={className}
            placeHolder={placeHolder}
            disabled={disabled}
          />
        )}
      />
    </FieldContainer>
  );
}
