import type { InputHTMLAttributes, ReactNode } from 'react';

export interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  prefixNode?: ReactNode;
  suffixNode?: ReactNode;
  containerClassName?: string;
}

export interface BaseInputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}
