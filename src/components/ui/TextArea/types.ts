import type { TextareaHTMLAttributes } from 'react';

export interface FormTextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export interface BaseTextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
}
