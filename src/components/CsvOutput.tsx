'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface CsvOutputProps {
  value: string
  rowCount: number
  onCopy?: () => void
}

export function CsvOutput({ value, rowCount, onCopy }: CsvOutputProps) {
  const [copied, setCopied] = useState(false)
  
  const handleCopy = () => {
    navigator.clipboard.writeText(value)
    setCopied(true)
    onCopy?.()
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col gap-2 h-full">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-text-secondary">
          CSV Output
        </label>
        <div className="flex items-center gap-3">
          <span className="text-xs text-text-tertiary">{rowCount} rows</span>
          <button
            onClick={handleCopy}
            disabled={!value}
            className={cn(
              "flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium transition-colors",
              "hover:bg-bg-hover disabled:opacity-50 disabled:cursor-not-allowed",
              copied ? "text-success" : "text-text-secondary"
            )}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
      <div className="relative flex-1 min-h-0 bg-bg-raised rounded-lg border border-border-default overflow-hidden">
        <textarea
          value={value}
          readOnly
          className="w-full h-full resize-none bg-transparent px-3 py-2 text-sm font-mono text-text-primary focus:outline-none"
          placeholder="CSV output will appear here..."
        />
      </div>
    </div>
  )
}