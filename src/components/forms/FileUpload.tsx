import { useRef, useState } from 'react';
import { UploadCloud, File as FileIcon, X, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import { IconButton } from '../foundations/IconButton';

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  status: 'uploading' | 'done' | 'error';
  progress?: number;
}

export interface FileUploadProps {
  files: UploadedFile[];
  onAdd: (files: File[]) => void;
  onRemove: (id: string) => void;
  accept?: string;
  multiple?: boolean;
  hint?: string;
  className?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FileUpload({
  files,
  onAdd,
  onRemove,
  accept = '.pdf,.doc,.docx',
  multiple = true,
  hint = 'PDF or Word, up to 10MB',
  className,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  function handleFiles(list: FileList | null) {
    if (!list) return;
    onAdd(Array.from(list));
  }

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          'flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-6 py-8 text-center transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          dragOver ? 'border-brand bg-primary-50' : 'border-border-strong hover:border-brand hover:bg-surface-sunken',
        )}
      >
        <span className="grid size-10 place-items-center rounded-full bg-primary-50 text-brand">
          <UploadCloud className="size-5" />
        </span>
        <span className="text-body-sm font-medium text-fg">
          Drag &amp; drop or <span className="text-brand">browse files</span>
        </span>
        <span className="text-caption text-fg-subtle">{hint}</span>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="sr-only"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </button>

      {files.length > 0 && (
        <ul className="flex flex-col gap-2">
          {files.map((file) => (
            <li
              key={file.id}
              className="flex items-center gap-3 rounded-md border border-border bg-surface px-3 py-2.5"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-md bg-surface-sunken text-fg-subtle">
                <FileIcon className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-body-sm font-medium text-fg">{file.name}</p>
                <p className="text-caption text-fg-subtle">{formatBytes(file.size)}</p>
                {file.status === 'uploading' && (
                  <div className="mt-1 h-1 w-full overflow-hidden rounded-pill bg-surface-sunken">
                    <div
                      className="h-full rounded-pill bg-brand transition-[width]"
                      style={{ width: `${file.progress ?? 0}%` }}
                    />
                  </div>
                )}
              </div>
              {file.status === 'done' && <CheckCircle2 className="size-4 shrink-0 text-success" />}
              <IconButton label={`Remove ${file.name}`} size="sm" variant="ghost" onClick={() => onRemove(file.id)}>
                <X />
              </IconButton>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
