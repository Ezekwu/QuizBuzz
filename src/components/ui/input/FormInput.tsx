import { useId } from 'react';

import { cn } from '@/lib/utils';

import type { FormInputProps } from './types';
import { Input } from './Input';

import { FieldContainer } from '../FieldContainer';

export function FormInput({
  label,
  error,
  prefixNode,
  suffixNode,
  containerClassName,
  ...props
}: FormInputProps) {
  const inputId = useId();

  return (
    <FieldContainer
      label={label}
      id={inputId}
      error={error}
      className={containerClassName}
    >
      <div className={cn('relative flex gap-2 items-center w-full h-full')}>
        {prefixNode && <div className="absolute left-4 z-10">{prefixNode}</div>}

        <Input
          id={inputId}
          {...props}
          className={cn(
            { 
              'pl-12': !!prefixNode,
              'pr-24': !!suffixNode 
            }, 
            props.className
          )}
        />

        {suffixNode && <div className="absolute right-4 z-10">{suffixNode}</div>}
      </div>
    </FieldContainer>
  );
}
