export default interface ImageUploaderProps {
  name: string;
  value: string | File | null;
  error?: string;
  readOnly?: boolean;
  isUploading?: boolean;
  uploadProgress?: number;
  onChange: (event: { name: string; value: File | null }) => void;
  children?: (props: { openFilePicker: () => void; imgUrl: string | null }) => React.ReactNode;
}
