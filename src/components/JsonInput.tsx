'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

interface JsonInputProps {
  value: string
  onChange: (value: string) => void
  error?: string
  label?: string
}

export function JsonInput({ value, onChange, error, label = "JSON Input" }: JsonInputProps) {
  const [lineCount, setLineCount] = useState(1)
  
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value)
    setLineCount(e.target.value.split('\n').length)
  }

  return (
    <div className="flex flex-col gap-2 h-full">
      <label className="text-sm font-medium text-text-secondary flex justify-between">
        <span>{label}</span>
        <span className="text-text-tertiary text-xs">{lineCount} lines</span>
      </label>
      <div className="relative flex-1 min-h-0">
        <textarea
          value={value}
          onChange={handleChange}
          placeholder={`e.g. {\n  "user": {\n    "name": "Sarah Chen",\n    "email": "sarah@example.com"\n  }\n}`}
          className={cn(
            "w-full h-full resize-none rounded-lg border bg-transparent px-3 py-2 text-sm font-mono",
            "focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/20",
            error ? "border-error" : "border-border-default",
            "text-text-primary placeholder:text-text-tertiary"
          )}
          spellCheck={false}
        />
        {error && (
          <div className="absolute bottom-2 left-2 right-2 text-xs text-error bg-bg-overlay/90 px-2 py-1 rounded">
            {error}
          </div>
        )}
      </div>
    </div>
  )
}