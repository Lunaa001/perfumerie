import { useRef, useState } from "react";
import { X } from "lucide-react";
import { uploadImage } from "../../services/upload.api";
import { resolveImageUrl } from "../../utils/resolveImageUrl";

interface ImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
  multiple?: boolean;
}

export function ImageUploader({ images, onChange, multiple = false }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const urls = await Promise.all(Array.from(files).map(uploadImage));
      onChange(multiple ? [...images, ...urls] : urls);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function removeImage(url: string) {
    onChange(images.filter((img) => img !== url));
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-3">
        {images.map((url) => (
          <div key={url} className="relative size-24 bg-ink/5">
            <img src={resolveImageUrl(url)} alt="" className="size-full object-cover" />
            <button
              type="button"
              onClick={() => removeImage(url)}
              className="absolute -top-2 -right-2 bg-ink text-white rounded-full p-1"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        onChange={(e) => handleFiles(e.target.files)}
        className="text-sm"
        disabled={uploading}
      />
      {uploading && <p className="text-xs text-ink/50 mt-1">Subiendo imagen...</p>}
    </div>
  );
}
