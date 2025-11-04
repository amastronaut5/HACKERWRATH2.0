import { useCallback, useRef, useState } from "react";
import { Upload, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { uploadPhotos } from "@/lib/api";

interface FileUploadProps {
  onUploadComplete: () => void;
}

export const FileUpload = ({ onUploadComplete }: FileUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileInput = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!e.target.files || e.target.files.length === 0) {
        return;
      }

      const imageFiles = Array.from(e.target.files).filter((file) =>
        file.type.startsWith("image/")
      );

      if (imageFiles.length === 0) {
        toast.error("No valid image files found");
        return;
      }

      setIsUploading(true);
      const toastId = toast.loading(`Uploading ${imageFiles.length} photos...`);

      try {
        const result = await uploadPhotos(imageFiles);
        
        if (result.errors && result.errors.length > 0) {
          toast.error(`Upload completed with ${result.errors.length} errors`, {
            id: toastId,
          });
          console.error("Upload errors:", result.errors);
        } else {
          toast.success(`Successfully uploaded ${result.count} photos`, {
            id: toastId,
          });
        }

        onUploadComplete();
      } catch (error) {
        toast.error(`Upload failed: ${error instanceof Error ? error.message : "Unknown error"}`, {
          id: toastId,
        });
        console.error("Upload error:", error);
      } finally {
        setIsUploading(false);
        // Reset input
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      }
    },
    [onUploadComplete]
  );

  const handleClick = () => {
    if (!isUploading) {
      fileInputRef.current?.click();
    }
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileInput}
        className="hidden"
        disabled={isUploading}
      />
      <Button
        onClick={handleClick}
        disabled={isUploading}
        className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all disabled:opacity-50"
      >
        {isUploading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Uploading...
          </>
        ) : (
          <>
            <Upload className="w-4 h-4 mr-2" />
            Upload Photos
          </>
        )}
      </Button>
    </>
  );
};
