import React, { useRef, useState } from 'react';
import { UploadCloud, X, File as FileIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export type FileUploadProps = {
    accept?: string;
    maxSize?: number; // in MB
    value?: File | string | null;
    onChange: (file: File | null) => void;
    error?: string;
    preview?: boolean;
    label?: string;
    description?: string;
    className?: string;
};

export function FileUpload({
    accept = 'image/*',
    maxSize = 5, // 5MB
    value,
    onChange,
    error,
    preview = true,
    label = 'Pilih File',
    description,
    className,
}: FileUploadProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragActive, setIsDragActive] = useState(false);
    const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);

    // Clean up local preview url on unmount or value change
    React.useEffect(() => {
        return () => {
            if (localPreviewUrl) {
                URL.revokeObjectURL(localPreviewUrl);
            }
        };
    }, [localPreviewUrl]);

    const handleFile = (file: File) => {
        // Validate Size
        if (file.size > maxSize * 1024 * 1024) {
            alert(`Ukuran file melebihi batas maksimal ${maxSize}MB.`);
            return;
        }

        // Generate preview if it's an image
        if (preview && file.type.startsWith('image/')) {
            if (localPreviewUrl) {
                URL.revokeObjectURL(localPreviewUrl);
            }
            const url = URL.createObjectURL(file);
            setLocalPreviewUrl(url);
        } else {
            setLocalPreviewUrl(null);
        }

        onChange(file);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setIsDragActive(true);
        } else if (e.type === 'dragleave') {
            setIsDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleRemove = (e: React.MouseEvent) => {
        e.stopPropagation();
        onChange(null);
        setLocalPreviewUrl(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    // Determine current display preview (existing string URL or local object URL)
    const currentPreviewUrl = typeof value === 'string' 
        ? (value.startsWith('http') || value.startsWith('/') ? value : `/storage/${value}`) 
        : localPreviewUrl;

    const isImage = accept.includes('image') || (value instanceof File && value.type.startsWith('image/')) || (typeof value === 'string' && /\.(jpg|jpeg|png|webp|gif)$/i.test(value));

    return (
        <div className={cn('space-y-2 w-full min-w-0', className)}>
            {label && <span className="block text-sm font-medium text-foreground">{label}</span>}
            
            <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                    'relative flex flex-col items-center justify-center min-h-[160px] w-full p-6 border-2 border-dashed rounded-xl cursor-pointer transition-all hover:bg-muted/30 focus-within:ring-2 focus-within:ring-primary/20',
                    isDragActive ? 'border-primary bg-primary/5' : 'border-border',
                    error ? 'border-destructive bg-destructive/5' : '',
                    currentPreviewUrl && isImage ? 'p-2 min-h-0' : ''
                )}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    accept={accept}
                    onChange={handleFileChange}
                    className="sr-only"
                />

                {currentPreviewUrl && isImage ? (
                    <div className="relative group rounded-lg overflow-hidden border border-border bg-muted max-h-64 w-full flex justify-center items-center">
                        <img
                            src={currentPreviewUrl}
                            alt="Preview"
                            className="object-contain max-h-60 w-auto rounded-lg transition-transform group-hover:scale-[1.02]"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <Button
                                type="button"
                                variant="destructive"
                                size="icon"
                                className="h-9 w-9 rounded-full"
                                onClick={handleRemove}
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ) : value ? (
                    <div className="flex items-center justify-between w-full p-3 bg-muted/50 border border-border rounded-lg gap-2">
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                            <FileIcon className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                            <span className="text-sm font-medium truncate" title={value instanceof File ? value.name : value.split('/').pop()}>
                                {value instanceof File ? value.name : value.split('/').pop()}
                            </span>
                            {value instanceof File && (
                                <span className="text-xs text-muted-foreground flex-shrink-0">
                                    ({(value.size / (1024 * 1024)).toFixed(2)} MB)
                                </span>
                            )}
                        </div>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive rounded-full"
                            onClick={handleRemove}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                ) : (
                    <div className="text-center space-y-2 select-none">
                        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <UploadCloud className="h-5 w-5" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium">
                                <span className="text-primary hover:underline">Pilih file</span> atau seret kesini
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {description || `${accept.replace('/*', '')} up to ${maxSize}MB`}
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {error && <p className="text-xs font-medium text-destructive">{error}</p>}
        </div>
    );
}
