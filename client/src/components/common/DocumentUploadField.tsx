import React, { useRef, useState } from 'react';
import { Upload, FileText, X, Loader2, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';

export interface UploadedDocumentItem {
  filename: string;
  original_name: string;
  mime_type: string;
  size_bytes: number;
  url: string;
  uploaded_at: string;
}

interface DocumentUploadFieldProps {
  value: UploadedDocumentItem[];
  onChange: (files: UploadedDocumentItem[]) => void;
  label?: string;
  helperText?: string;
  required?: boolean;
  compact?: boolean;
}

function formatFileSize(bytes: number): string {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const DocumentUploadField: React.FC<DocumentUploadFieldProps> = ({
  value,
  onChange,
  label = 'Supporting documents (optional)',
  helperText = 'Accepted: PDF, PNG, JPG, DOC, DOCX, TXT, CSV (max 10 MB per file, up to 5 files).',
  required = false,
  compact = false,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files ? Array.from(e.target.files) : [];
    if (selectedFiles.length === 0) return;

    if (value.length + selectedFiles.length > 5) {
      setUploadError('You can attach up to 5 supporting documents per submission.');
      e.target.value = '';
      return;
    }

    setUploadError(null);
    setUploading(true);
    try {
      const res = await api.uploadDocuments(selectedFiles);
      if (res.success && Array.isArray(res.files)) {
        onChange([...value, ...res.files]);
      } else {
        setUploadError('Could not upload document. Please try again.');
      }
    } catch (err: any) {
      setUploadError(err.message || 'Document upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleRemove = (idx: number) => {
    const next = [...value];
    next.splice(idx, 1);
    onChange(next);
  };

  return (
    <div className={compact ? 'space-y-2' : 'space-y-2.5'}>
      <label className="block text-xs font-medium text-ink-2">
        {label} {required && <span className="text-error">*</span>}
      </label>

      <div
        className={`rounded-[var(--radius-input)] border border-dashed border-rule bg-paper-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          compact ? 'p-3' : 'p-4'
        }`}
      >
        <div className="min-w-0">
          <p className="text-xs text-ink-2 m-0 leading-relaxed">{helperText}</p>
        </div>

        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.txt,.csv"
          onChange={handleFileChange}
          className="hidden"
          aria-label="Choose supporting documents to upload"
        />

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading || value.length >= 5}
          aria-busy={uploading}
          className="btn-card btn-card-sm shrink-0 whitespace-nowrap"
        >
          {uploading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin text-accent-2" aria-hidden="true" />
              <span>Uploading…</span>
            </>
          ) : (
            <>
              <Upload className="w-3.5 h-3.5 text-accent-2" aria-hidden="true" />
              <span>Upload</span>
            </>
          )}
        </button>
      </div>

      {uploadError && (
        <div
          className="p-2.5 rounded-[var(--radius-input)] bg-paper-2 border border-error text-xs text-error flex items-center gap-2"
          role="alert"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{uploadError}</span>
        </div>
      )}

      {value.length > 0 && (
        <ul className="space-y-1.5 list-none p-0 m-0">
          {value.map((file, idx) => (
            <li
              key={file.filename}
              className="flex items-center justify-between gap-3 px-3 py-2 rounded-[var(--radius-input)] bg-cotton border border-rule text-xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-3.5 h-3.5 text-accent-2 shrink-0" aria-hidden="true" />
                <a
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink truncate hover:text-accent-2 no-underline"
                >
                  {file.original_name}
                </a>
                <span className="num text-muted shrink-0">
                  ({formatFileSize(file.size_bytes)})
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                aria-label={`Remove ${file.original_name}`}
                className="p-1 text-muted hover:text-error rounded transition-colors shrink-0"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
