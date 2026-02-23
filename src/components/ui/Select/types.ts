import type { Control } from "react-hook-form";

export type Option = {
  label: React.ReactNode;
  customLabel?: React.ReactNode;
  value: string;
};

export interface BaseSelectProps {
  className?: string;
  options: Option[];
  placeHolder?: string;
  value?: string | undefined;
  name?: string;
  prefixNode?: React.ReactNode;
  hideIcon?: boolean;
  disabled?: boolean;
  onChange?: (value: string) => void;
}

export interface FormSelectProps extends Omit<BaseSelectProps, 'onChange' | 'value'> {
  label?: string;
  error?: string;
  name: string;
  control?: Control<any>;
  containerClassName?: string;
}

export interface MultiSelectProps {
  className?: string;
  options: Option[];
  placeHolder?: string;
  emptyStateText?: string;
  value: string[] | undefined;
  name?: string;
  prefixNode?: React.ReactNode;
  hideIcon?: boolean;
  disabled?: boolean;
  onChange: (values: string[]) => void;
}

export interface FormMultiSelectProps extends MultiSelectProps {
  label?: string;
  error?: string;
}
