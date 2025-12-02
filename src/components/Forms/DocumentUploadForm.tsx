import React, { useState } from 'react'
import RichTextEditor from './RichTextEditor'

interface Document {
  type: string
  file: File | null
  description: string
}

interface DocumentUploadFormProps {
  documents: Document[]
  onChange: (documents: Document[]) => void
}

const DOCUMENT_TYPES = [
  'Certificate of Incorporation (BRELA)',
  'Memorandum and Articles of Association',
  'Proof of Paid-up Capital',
  'Business Plan & Feasibility Study',
  'IT Security Policy & Disaster Recovery Plan',
  'Board Resolution',
  'Other Supporting Document'
]

const DocumentUploadForm: React.FC<DocumentUploadFormProps> = ({ documents, onChange }) => {
  const [newDoc, setNewDoc] = useState<Document>({
    type: '',
    file: null,
    description: '',
  })

  const handleAdd = () => {
    if (newDoc.type && newDoc.file) {
      onChange([...documents, newDoc])
      setNewDoc({
        type: '',
        file: null,
        description: '',
      })
    }
  }

  const handleRemove = (index: number) => {
    const updated = documents.filter((_, i) => i !== index)
    onChange(updated)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setNewDoc({ ...newDoc, file: e.target.files[0] })
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-md bg-slate-50 p-4 dark:bg-slate-800">
        <h4 className="mb-4 text-sm font-semibold text-slate-900 dark:text-slate-100">Add Document</h4>
        
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Document Type
            </label>
            <select
              value={newDoc.type}
              onChange={(e) => setNewDoc({ ...newDoc, type: e.target.value })}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
            >
              <option value="">Select Document Type...</option>
              {DOCUMENT_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="mb-[1px]">
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              File Upload
            </label>
            <input
              type="file"
              onChange={handleFileChange}
              className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-full file:border-0 file:bg-emerald-50 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-emerald-700 hover:file:bg-emerald-100 dark:file:bg-emerald-900/20 dark:file:text-emerald-400"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Description / Details (Rich Text)
            </label>
            <RichTextEditor
              value={newDoc.description}
              onChange={(value) => setNewDoc({ ...newDoc, description: value })}
              placeholder="Provide details about this document to assist in analysis..."
              rows={4}
            />
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Provide context, page references, or summaries to help reviewers analyze this document faster.
            </p>
          </div>

          <button
            onClick={handleAdd}
            disabled={!newDoc.type || !newDoc.file}
            className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-700 hover:shadow focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-all dark:focus:ring-offset-slate-800"
          >
            Add Document
          </button>
        </div>
      </div>

      {documents.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Uploaded Documents</h4>
          {documents.map((doc, idx) => (
            <div key={idx} className="rounded-md border border-slate-200 p-4 transition-all hover:border-emerald-200 hover:shadow-sm dark:border-slate-700 dark:hover:border-emerald-900/50">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{doc.type}</p>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                    File: {doc.file?.name} ({(doc.file?.size ? doc.file.size / 1024 : 0).toFixed(1)} KB)
                  </p>
                  {doc.description && (
                    <div className="mt-2 rounded bg-slate-50 p-2 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <span className="font-semibold">Notes:</span> {doc.description}
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => handleRemove(idx)}
                  className="text-red-500 hover:text-red-700"
                >
                  &times;
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default DocumentUploadForm