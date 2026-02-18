import { useEffect, useRef, useState } from 'react';
import { BiImageAdd } from 'react-icons/bi';
import { PiWarning as Warning } from 'react-icons/pi';
import type ImageUploaderProps from './types';
import { cn } from '@/lib/utils';
// import { Loader } from '@/components/Loader';

export function ImageUploader({
  name,
  value,
  error,
  readOnly,
  onChange,
  children,
  uploadProgress = 0,
  isUploading = false,
}: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imgPreviewSrc, setImgPreviewSrc] = useState<string | null>(null);

  function openFilePicker() {
    if (readOnly || isUploading) return;
    fileInputRef.current?.click();
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    onChange({ name, value: file });
  }

  const defaultComponent = () => (
    <button
      name={name}
      type="button"
      onClick={openFilePicker}
      disabled={isUploading}
      className={cn(
        'w-full cursor-pointer relative group transition-all duration-200',
        (readOnly || isUploading) && 'cursor-not-allowed'
      )}
    >
      {imgPreviewSrc ? (
        <div className="relative overflow-hidden rounded-2xl">
          <img
            src={imgPreviewSrc}
            alt="event image"
            className={cn('w-full h-[300px] object-cover rounded-2xl', isUploading && 'opacity-50')}
          />

          {isUploading && (
            <div className="absolute inset-0 flex flex-col justify-center items-center bg-black/30 backdrop-blur-sm rounded-2xl">
              <div className="w-48 bg-white/20 rounded-full h-2 overflow-hidden border border-white/30">
                <div
                  className="bg-amber-400 h-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-white mt-3 font-black text-xl drop-shadow-md">{uploadProgress}%</p>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white h-[300px] w-full rounded-2xl flex flex-col justify-center items-center border-4 border-dashed border-[#EFDCCB] group-hover:border-[#78350f] transition-all p-8 text-center">
          <BiImageAdd className="text-6xl text-amber-900/40 group-hover:text-[#78350f] mb-4 transition-colors" />
          <p className="max-w-[320px] font-black text-amber-900/60 group-hover:text-[#78350f] text-sm uppercase tracking-tight transition-colors">
            CLICK TO UPLOAD COVER IMAGE
          </p>
          <p className="mt-2 text-xs font-bold text-amber-800/40 uppercase tracking-widest">
            Max 5mb • 1200 × 800 (4:3)
          </p>
        </div>
      )}
    </button>
  );

  useEffect(() => {
    if (!value) {
      setImgPreviewSrc(null);
    } else if (value instanceof File) {
      const objectUrl = URL.createObjectURL(value);
      setImgPreviewSrc(objectUrl);

      return () => {
        URL.revokeObjectURL(objectUrl);
      };
    } else {
      setImgPreviewSrc(value);
    }
  }, [value]);

  return (
    <div>
      {children?.({
        imgUrl: imgPreviewSrc,
        openFilePicker,
      }) || defaultComponent()}
      {error && (
        <div className="text-error-500 font-medium text-xs my-2 flex items-center fill-error-500 gap-1">
          <Warning className="text-base" /> {error}
        </div>
      )}
      <input
        ref={fileInputRef}
        className="hidden"
        type="file"
        accept="image/*"
        onChange={handleChange}
        disabled={isUploading}
      />
    </div>
  );
}
