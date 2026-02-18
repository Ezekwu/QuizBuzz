import { useId } from 'react';

import { FieldContainer } from '../FieldContainer';

import type { FormTextAreaProps } from './types';
import { TextArea } from './TextArea';

export function FormTextArea({ error, label, ...props }: FormTextAreaProps) {
  const textAreaId = useId();

  return (
    <FieldContainer id={textAreaId} error={error} label={label}>
      <TextArea id={textAreaId} {...props} />
    </FieldContainer>
  );
}
