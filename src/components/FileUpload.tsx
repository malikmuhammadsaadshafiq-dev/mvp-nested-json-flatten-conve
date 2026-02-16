'use client'

import { useState, useRef } from 'react'
import { Upload, FileJson } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FileUploadProps {
  onFileContent: (content: string) => void
  accept?: string
}

export function FileUpload({ onFileContent, accept = '.json' }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      alert('File too large. Max 5MB.')
      return
    }
    
    setFileName(file.name)
    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target?.result as string
      onFileContent(text)
    }
    reader.readAsText(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      handleFile(e.target.files[0])
    }
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
      onDragLeave={() => setDragActive(false)}
      onClick={() => inputRef.current?.click()}
      className={cn(
        "relative border-2 border-dashed rounded-lg p-6 cursor-pointer transition-colors duration-150",
        dragActive 
          ? "border-accent bg-accent/10" 
          : "border-border-default hover:border-border-strong hover:bg-bg-hover"
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
      <div className="flex flex-col items-center gap-2 text-text-secondary">
        {fileName ? (
          <>
            <FileJson className="w-8 h-8 text-accent" />
            <span className="text-sm font-medium text-text-primary">{fileName}</span>
            <span className="text-xs">Click or drop to replace</span>
          </>
        ) : (
          <>
            <Upload className="w-8 h-8" />
            <span className="text-sm font-medium">Drop JSON file or click to browse</span>
            <span className="text-xs text-text-tertiary">Supports .json files up to 5MB</span>
          </>
        )}
      </div>
    </div>
  )
}