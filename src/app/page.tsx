'use client'

import { useState, useEffect } from 'react'
import { 
  FileJson, 
  Table, 
  Settings, 
  Trash2, 
  Download, 
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  Moon,
  Sun,
  User,
  Copy,
  AlertCircle,
  ChevronRight
} from 'lucide-react'
import { JsonInput } from '@/components/JsonInput'
import { CsvOutput } from '@/components/CsvOutput'
import { FileUpload } from '@/components/FileUpload'
import { cn, convertJsonToCsv, ConversionRecord } from '@/lib/utils'

type Tab = 'home' | 'dashboard' | 'settings'
type ArrayMode = 'expand' | 'join'
type SortBy = 'date' | 'rows' | 'status'

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [jsonInput, setJsonInput] = useState('')
  const [csvOutput, setCsvOutput] = useState('')
  const [rowCount, setRowCount] = useState(0)
  const [arrayMode, setArrayMode] = useState<ArrayMode>('expand')
  const [delimiter, setDelimiter] = useState(',')
  const [arrayDelimiter, setArrayDelimiter] = useState(';')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  
  const [history, setHistory] = useState<ConversionRecord[]>([
    {
      id: 'conv-001',
      timestamp: '2024-03-15T09:23:00Z',
      jsonPreview: '{"order":{"id":"ORD-8921","customer":{"name":"Sarah Chen","email":"sarah.chen@techcorp.com"},"items":[{"sku":"WRK-001","price":49.99},{"sku":"WRK-002","price":129.5}]}}',
      rowCount: 2,
      arrayMode: 'expand',
      status: 'success'
    },
    {
      id: 'conv-002',
      timestamp: '2024-03-15T10:45:00Z',
      jsonPreview: '{"users":[{"id":1,"profile":{"firstName":"Marcus","lastName":"Johnson","roles":["admin","editor"]}}]}',
      rowCount: 1,
      arrayMode: 'join',
      status: 'success'
    },
    {
      id: 'conv-003',
      timestamp: '2024-03-14T16:30:00Z',
      jsonPreview: '{"event":{"type":"purchase","timestamp":"2024-03-14T16:30:00Z","products":[{"name":"Analytics Pro","price":299,"tags":["saas","analytics"]}]}}',
      rowCount: 1,
      arrayMode: 'expand',
      status: 'success'
    },
    {
      id: 'conv-004',
      timestamp: '2024-03-14T11:15:00Z',
      jsonPreview: '{"logs":[{"level":"error","message":"Connection timeout","metadata":{"host":"db-01","port":5432}}]}',
      rowCount: 1,
      arrayMode: 'join',
      status: 'success'
    },
    {
      id: 'conv-005',
      timestamp: '2024-03-13T14:20:00Z',
      jsonPreview: '{"inventory":{"warehouse":"NYC-01","stock":[{"sku":"LAPTOP-001","qty":45},{"sku":"MOUSE-002","qty":120}]}}',
      rowCount: 2,
      arrayMode: 'expand',
      status: 'success'
    },
    {
      id: 'conv-006',
      timestamp: '2024-03-13T09:00:00Z',
      jsonPreview: '{"api_response":{"status":200,"data":{"customers":[{"id":"C-001","name":"Emily Rodriguez"},{"id":"C-002","name":"David Kim"}]}}}',
      rowCount: 2,
      arrayMode: 'expand',
      status: 'success'
    },
    {
      id: 'conv-007',
      timestamp: '2024-03-12T17:45:00Z',
      jsonPreview: '{"metrics":{"cpu":45.2,"memory":78.9,"disk":{"total":512,"used":398}}}',
      rowCount: 1,
      arrayMode: 'join',
      status: 'success'
    },
    {
      id: 'conv-008',
      timestamp: '2024-03-12T13:10:00Z',
      jsonPreview: '{"transactions":[{"id":"TX-001","amount":150.00,"currency":"USD"},{"id":"TX-002","amount":230.50,"currency":"EUR"}]}',
      rowCount: 2,
      arrayMode: 'expand',
      status: 'success'
    },
    {
      id: 'conv-009',
      timestamp: '2024-03-11T15:30:00Z',
      jsonPreview: '{"config":{"env":"production","services":{"database":{"host":"prod-db.internal","replicas":3}}}}',
      rowCount: 1,
      arrayMode: 'join',
      status: 'success'
    },
    {
      id: 'conv-010',
      timestamp: '2024-03-11T10:00:00Z',
      jsonPreview: '{"invalid json data',
      rowCount: 0,
      arrayMode: 'expand',
      status: 'error'
    },
    {
      id: 'conv-011',
      timestamp: '2024-03-10T16:00:00Z',
      jsonPreview: '{"team":{"name":"Engineering","members":[{"name":"Alex Thompson","role":"Lead"},{"name":"Jordan Lee","role":"DevOps"}]}}',
      rowCount: 2,
      arrayMode: 'expand',
      status: 'success'
    },
    {
      id: 'conv-012',
      timestamp: '2024-03-10T09:30:00Z',
      jsonPreview: '{"analytics":{"pageviews":15420,"unique_visitors":8930,"bounce_rate":0.42}}',
      rowCount: 1,
      arrayMode: 'join',
      status: 'success'
    }
  ])
  
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortBy>('date')
  const [darkMode, setDarkMode] = useState(true)
  const [userName, setUserName] = useState('Data Analyst')
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  
  useEffect(() => {
    const savedHistory = localStorage.getItem('converterHistory')
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory))
      } catch {}
    }
    const savedUser = localStorage.getItem('userName')
    if (savedUser) setUserName(savedUser)
    const savedDark = localStorage.getItem('darkMode')
    if (savedDark) setDarkMode(JSON.parse(savedDark))
  }, [])
  
  useEffect(() => {
    localStorage.setItem('converterHistory', JSON.stringify(history))
  }, [history])
  
  useEffect(() => {
    localStorage.setItem('userName', userName)
  }, [userName])
  
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])
  
  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({message, type})
    setTimeout(() => setToast(null), 3000)
  }
  
  const handleConvert = () => {
    if (!jsonInput.trim()) {
      setError('Please enter JSON data')
      return
    }
    
    setLoading(true)
    setError('')
    
    setTimeout(() => {
      try {
        const parsed = JSON.parse(jsonInput)
        const { csv, rowCount: count } = convertJsonToCsv(parsed, arrayMode, delimiter, arrayDelimiter)
        setCsvOutput(csv)
        setRowCount(count)
        
        const newRecord: ConversionRecord = {
          id: `conv-${Date.now()}`,
          timestamp: new Date().toISOString(),
          jsonPreview: jsonInput.slice(0, 200) + (jsonInput.length > 200 ? '...' : ''),
          rowCount: count,
          arrayMode,
          status: 'success'
        }
        setHistory(prev => [newRecord, ...prev].slice(0, 100))
        showToast(`Converted to ${count} rows`, 'success')
      } catch (e) {
        setError('Invalid JSON format. Please check your syntax.')
        const newRecord: ConversionRecord = {
          id: `conv-${Date.now()}`,
          timestamp: new Date().toISOString(),
          jsonPreview: jsonInput.slice(0, 200),
          rowCount: 0,
          arrayMode,
          status: 'error'
        }
        setHistory(prev => [newRecord, ...prev])
        showToast('Conversion failed', 'error')
      } finally {
        setLoading(false)
      }
    }, 300)
  }
  
  const handleClear = () => {
    setJsonInput('')
    setCsvOutput('')
    setRowCount(0)
    setError('')
  }
  
  const handleDeleteHistory = (id: string) => {
    setHistory(prev => prev.filter(h => h.id !== id))
    showToast('Record deleted', 'success')
  }
  
  const handleExportData = () => {
    const dataStr = JSON.stringify(history, null, 2)
    navigator.clipboard.writeText(dataStr)
    showToast('History copied to clipboard', 'success')
  }
  
  const handleFileUpload = (content: string) => {
    setJsonInput(content)
    showToast('File loaded successfully', 'success')
  }
  
  const handleDownloadCsv = () => {
    if (!csvOutput) return
    const blob = new Blob([csvOutput], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `converted-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
    showToast('CSV downloaded', 'success')
  }
  
  const filteredHistory = history
    .filter(h => 
      h.jsonPreview.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.id.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      if (sortBy === 'rows') return b.rowCount - a.rowCount
      if (sortBy === 'status') return (a.status === 'error' ? 1 : 0) - (b.status === 'error' ? 1 : 0)
      return 0
    })
  
  const successCount = history.filter(h => h.status === 'success').length
  const errorCount = history.filter(h => h.status === 'error').length
  const totalRows = history.reduce((sum, h) => sum + h.rowCount, 0)
  
  return (
    <div className="min-h-screen bg-bg-base text-text-primary">
      {toast && (
        <div className={cn(
          "fixed bottom-4 right-4 px-4 py-3 rounded-lg shadow-lg z-50 animate-slide-up",
          toast.type === 'success' ? "bg-success/20 border border-success text-success" : "bg-error/20 border border-error text-error"
        )}>
          <div className="flex items-center gap-2">
            {toast.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        </div>
      )}
      
      <nav className="sticky top-0 z-40 bg-bg-base/80 backdrop-blur-xl border-b border-border-default">
        <div className="max-w-6xl mx-auto px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-accent flex items-center justify-center">
              <Table className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-sm tracking-tight">JSON Flatten</span>
          </div>
          
          <div className="flex items-center gap-1">
            {(['home', 'dashboard', 'settings'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                  activeTab === tab 
                    ? "bg-accent/10 text-accent" 
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"
                )}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </nav>
      
      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-bg-raised border border-border-default rounded-lg p-4 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <label className="text-xs font-medium text-text-secondary uppercase tracking-wider">Array Mode</label>
                <div className="flex bg-bg-base rounded-md p-0.5 border border-border-default">
                  <button
                    onClick={() => setArrayMode('expand')}
                    className={cn(
                      "px-3 py-1.5 rounded text-xs font-medium transition-colors",
                      arrayMode === 'expand' ? "bg-bg-raised text-text-primary shadow-sm" : "text-text-secondary hover:text-text-primary"
                    )}
                  >
                    Expand Rows
                  </button>
                  <button
                    onClick={() => setArrayMode('join')}
                    className={cn(
                      "px-3 py-1.5 rounded text-xs font-medium transition-colors",
                      arrayMode === 'join' ? "bg-bg-raised text-text-primary shadow-sm" : "text-text-secondary hover:text-text-primary"
                    )}
                  >
                    Join Values
                  </button>
                </div>
              </div>
              
              <div className="h-6 w-px bg-border-default" />
              
              <div className="flex items-center gap-2">
                <label className="text-xs font-medium text-text-secondary">Delimiter</label>
                <select
                  value={delimiter}
                  onChange={(e) => setDelimiter(e.target.value)}
                  className="h-7 px-2 rounded border border-border-default bg-bg-base text-xs focus:border-accent focus:outline-none"
                >
                  <option value=",">Comma (,)</option>
                  <option value=";">Semicolon (;)</option>
                  <option value="\t">Tab</option>
                  <option value="|">Pipe (|)</option>
                </select>
              </div>
              
              {arrayMode === 'join' && (
                <div className="flex items-center gap-2">
                  <label className="text-xs font-medium text-text-secondary">Array Join</label>
                  <input
                    type="text"
                    value={arrayDelimiter}
                    onChange={(e) => setArrayDelimiter(e.target.value)}
                    className="h-7 w-16 px-2 rounded border border-border-default bg-bg-base text-xs focus:border-accent focus:outline-none"
                    placeholder=";"
                  />
                </div>
              )}
              
              <div className="flex-1" />
              
              <button
                onClick={handleClear}
                className="px-3 py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
              >
                Clear
              </button>
              <button
                onClick={handleConvert}
                disabled={loading || !jsonInput.trim()}
                className={cn(
                  "px-4 py-1.5 rounded-md text-xs font-medium text-white transition-all",
                  "bg-accent hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed",
                  "flex items-center gap-2"
                )}
              >
                {loading ? (
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <FileJson className="w-3.5 h-3.5" />
                )}
                Convert
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[calc(100vh-280px)] min-h-[400px]">
              <div className="bg-bg-raised border border-border-default rounded-lg p-4 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold">Input</h2>
                  <div className="text-xs text-text-secondary">Paste or upload</div>
                </div>
                <div className="flex-1 min-h-0 mb-3">
                  <JsonInput
                    value={jsonInput}
                    onChange={setJsonInput}
                    error={error}
                    label="JSON Data"
                  />
                </div>
                <FileUpload onFileContent={handleFileUpload} />
              </div>
              
              <div className="bg-bg-raised border border-border-default rounded-lg p-4 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold">Output</h2>
                  <button
                    onClick={handleDownloadCsv}
                    disabled={!csvOutput}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-border-default hover:bg-bg-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download CSV
                  </button>
                </div>
                <div className="flex-1 min-h-0">
                  <CsvOutput 
                    value={csvOutput} 
                    rowCount={rowCount}
                    onCopy={() => showToast('Copied to clipboard', 'success')}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <div className="text-xs text-text-secondary mb-1">Total Conversions</div>
                <div className="text-2xl font-semibold tabular-nums">{history.length}</div>
                <div className="text-xs text-success mt-1">{successCount} successful</div>
              </div>
              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <div className="text-xs text-text-secondary mb-1">Success Rate</div>
                <div className="text-2xl font-semibold tabular-nums">
                  {history.length > 0 ? Math.round((successCount / history.length) * 100) : 0}%
                </div>
                <div className="text-xs text-text-tertiary mt-1">{errorCount} failed</div>
              </div>
              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <div className="text-xs text-text-secondary mb-1">Total Rows Generated</div>
                <div className="text-2xl font-semibold tabular-nums">{totalRows.toLocaleString()}</div>
                <div className="text-xs text-text-tertiary mt-1">Across all conversions</div>
              </div>
            </div>
            
            <div className="bg-bg-raised border border-border-default rounded-lg overflow-hidden">
              <div className="p-4 border-b border-border-default flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-sm font-semibold">Conversion History</h2>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
                    <input
                      type="text"
                      placeholder="Search history..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="h-8 pl-9 pr-3 rounded-md border border-border-default bg-bg-base text-sm focus:border-accent focus:outline-none w-full sm:w-64"
                    />
                  </div>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortBy)}
                    className="h-8 px-3 rounded-md border border-border-default bg-bg-base text-sm focus:border-accent focus:outline-none"
                  >
                    <option value="date">Sort by Date</option>
                    <option value="rows">Sort by Rows</option>
                    <option value="status">Sort by Status</option>
                  </select>
                </div>
              </div>
              
              {filteredHistory.length === 0 ? (
                <div className="p-12 text-center">
                  <Clock className="w-12 h-12 text-text-tertiary mx-auto mb-3" />
                  <h3 className="text-sm font-medium text-text-secondary mb-1">No conversions found</h3>
                  <p className="text-xs text-text-tertiary">Try adjusting your search or convert some JSON data.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border-default bg-bg-base">
                        <th className="text-left px-4 py-3 text-xs font-medium text-text-secondary">ID</th>
                        <th className="text-left px-4 py-3 text-xs font-medium text-text-secondary">Date</th>
                        <th className="text-left px-4 py-3 text-xs font-medium text-text-secondary">Mode</th>
                        <th className="text-left px-4 py-3 text-xs font-medium text-text-secondary">Rows</th>
                        <th className="text-left px-4 py-3 text-xs font-medium text-text-secondary">Status</th>
                        <th className="text-right px-4 py-3 text-xs font-medium text-text-secondary">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredHistory.map((record) => (
                        <tr key={record.id} className="border-b border-border-default last:border-0 hover:bg-bg-hover transition-colors">
                          <td className="px-4 py-3 font-mono text-xs text-text-secondary">{record.id}</td>
                          <td className="px-4 py-3 text-text-secondary">
                            {new Date(record.timestamp).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-xs px-2 py-0.5 rounded-full bg-bg-base border border-border-default">
                              {record.arrayMode}
                            </span>
                          </td>
                          <td className="px-4 py-3 tabular-nums">{record.rowCount}</td>
                          <td className="px-4 py-3">
                            {record.status === 'success' ? (
                              <span className="flex items-center gap-1 text-xs text-success">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Success
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 text-xs text-error">
                                <XCircle className="w-3.5 h-3.5" /> Failed
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              onClick={() => handleDeleteHistory(record.id)}
                              className="p-1.5 rounded-md hover:bg-error/10 hover:text-error text-text-tertiary transition-colors"
                              title="Delete record"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
        
        {activeTab === 'settings' && (
          <div className="max-w-2xl animate-fade-in">
            <div className="bg-bg-raised border border-border-default rounded-lg divide-y divide-border-default">
              <div className="p-4">
                <h2 className="text-sm font-semibold mb-4">Profile</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-1.5">Display Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
                      <input
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="w-full h-9 pl-9 pr-3 rounded-md border border-border-default bg-bg-base text-sm focus:border-accent focus:outline-none"
                        placeholder="e.g., Sarah Chen"
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <h2 className="text-sm font-semibold mb-4">Preferences</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium">Dark Mode</div>
                      <div className="text-xs text-text-secondary">Toggle between dark and light theme</div>
                    </div>
                    <button
                      onClick={() => setDarkMode(!darkMode)}
                      className={cn(
                        "w-11 h-6 rounded-full transition-colors relative",
                        darkMode ? "bg-accent" : "bg-bg-hover"
                      )}
                    >
                      <div className={cn(
                        "absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform",
                        darkMode ? "translate-x-5" : "translate-x-0"
                      )}>
                        {darkMode ? <Moon className="w-3 h-3 text-bg-base m-0.5" /> : <Sun className="w-3 h-3 text-bg-base m-0.5" />}
                      </div>
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium">Default Delimiter</div>
                      <div className="text-xs text-text-secondary">Set your preferred CSV delimiter</div>
                    </div>
                    <select
                      value={delimiter}
                      onChange={(e) => setDelimiter(e.target.value)}
                      className="h-8 px-3 rounded-md border border-border-default bg-bg-base text-sm focus:border-accent focus:outline-none"
                    >
                      <option value=",">Comma</option>
                      <option value=";">Semicolon</option>
                      <option value="\t">Tab</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <h2 className="text-sm font-semibold mb-4">Data</h2>
                <button
                  onClick={handleExportData}
                  className="flex items-center gap-2 px-4 py-2 rounded-md border border-border-default hover:bg-bg-hover text-sm font-medium transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  Export History to Clipboard
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
}
