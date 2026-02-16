import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export interface ConversionRecord {
  id: string
  timestamp: string
  jsonPreview: string
  rowCount: number
  arrayMode: 'expand' | 'join'
  status: 'success' | 'error'
}

export function flattenObject(obj: any, prefix = '', result: Record<string, any> = {}): Record<string, any> {
  if (obj === null || obj === undefined) {
    result[prefix] = ''
    return result
  }
  
  if (Array.isArray(obj)) {
    result[prefix] = obj
    return result
  }
  
  if (typeof obj === 'object') {
    Object.keys(obj).forEach(key => {
      const newKey = prefix ? `${prefix}.${key}` : key
      flattenObject(obj[key], newKey, result)
    })
    return result
  }
  
  result[prefix] = obj
  return result
}

export function convertJsonToCsv(
  jsonData: any,
  arrayMode: 'expand' | 'join',
  delimiter: string,
  arrayDelimiter: string
): { csv: string; rowCount: number } {
  try {
    let dataArray: any[]
    
    if (Array.isArray(jsonData)) {
      dataArray = jsonData
    } else {
      dataArray = [jsonData]
    }
    
    if (dataArray.length === 0) {
      return { csv: '', rowCount: 0 }
    }
    
    const allKeys = new Set<string>()
    const rows: Record<string, any>[] = []
    
    dataArray.forEach((item) => {
      const flat = flattenObject(item)
      
      if (arrayMode === 'join') {
        const processedRow: Record<string, any> = {}
        Object.keys(flat).forEach(key => {
          if (Array.isArray(flat[key])) {
            processedRow[key] = flat[key].map((v: any) => 
              typeof v === 'object' ? JSON.stringify(v) : String(v)
            ).join(arrayDelimiter)
          } else {
            processedRow[key] = flat[key]
          }
        })
        rows.push(processedRow)
        Object.keys(processedRow).forEach(k => allKeys.add(k))
      } else {
        const arrays: {key: string; values: any[]}[] = []
        const nonArrayKeys: string[] = []
        
        Object.keys(flat).forEach(key => {
          if (Array.isArray(flat[key]) && flat[key].length > 0) {
            arrays.push({key, values: flat[key]})
          } else {
            nonArrayKeys.push(key)
          }
        })
        
        if (arrays.length === 0) {
          const cleanRow: Record<string, any> = {}
          Object.keys(flat).forEach(key => {
            if (!Array.isArray(flat[key])) {
              cleanRow[key] = flat[key]
            } else {
              cleanRow[key] = ''
            }
          })
          rows.push(cleanRow)
          Object.keys(cleanRow).forEach(k => allKeys.add(k))
        } else {
          const primaryArray = arrays[0]
          primaryArray.values.forEach((val, idx) => {
            const row: Record<string, any> = {}
            
            nonArrayKeys.forEach(key => {
              if (!Array.isArray(flat[key])) {
                row[key] = flat[key]
              }
            })
            
            if (typeof val === 'object' && val !== null) {
              const nested = flattenObject(val, primaryArray.key)
              Object.assign(row, nested)
            } else {
              row[primaryArray.key] = val
            }
            
            arrays.slice(1).forEach((arr, arrIdx) => {
              if (idx < arr.values.length) {
                row[`${arr.key}[${idx}]`] = arr.values[idx]
              }
            })
            
            rows.push(row)
            Object.keys(row).forEach(k => allKeys.add(k))
          })
        }
      }
    })
    
    const headers = Array.from(allKeys).sort()
    const lines: string[] = []
    
    lines.push(headers.join(delimiter))
    
    rows.forEach(row => {
      const values = headers.map(header => {
        let val = row[header]
        if (val === undefined || val === null) val = ''
        val = String(val)
        if (val.includes('"') || val.includes(delimiter) || val.includes('\n') || val.includes('\r')) {
          val = `"${val.replace(/"/g, '""')}"`
        }
        return val
      })
      lines.push(values.join(delimiter))
    })
    
    return { csv: lines.join('\n'), rowCount: rows.length }
  } catch (error) {
    throw error
  }
}