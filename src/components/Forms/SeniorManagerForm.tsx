import React, { useState } from 'react'
import NationalitySelect from './NationalitySelect'

interface ManagerDocument {
  type: string
  file: File
}

interface SeniorManager {
  fullName: string
  nationality: string
  position: string
  documents: ManagerDocument[]
}

interface SeniorManagerFormProps {
  managers: SeniorManager[]
  onChange: (managers: SeniorManager[]) => void
  formType: string // 'Form B' or 'Form E'
}

const MANAGER_DOC_TYPES = [
  "Form B - Fit & Proper",
  "Character Reference Letters",
  "Police Clearance Certificate",
  "Credit Bureau Report",
  "Curriculum Vitae",
  "Academic & Professional Certificates",
  "Passport / NIDA"
]

const SeniorManagerForm: React.FC<SeniorManagerFormProps> = ({ managers, onChange, formType }) => {
  const [newManager, setNewManager] = useState<SeniorManager>({
    fullName: '',
    nationality: '',
    position: '',
    documents: [],
  })

  const [selectedDocType, setSelectedDocType] = useState('')
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const handleAdd = () => {
    if (newManager.fullName && newManager.position) {
      onChange([...managers, newManager])
      setNewManager({
        fullName: '',
        nationality: '',
        position: '',
        documents: [],
      })
      setSelectedDocType('')
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleAddDocument = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && selectedDocType) {
      const newDoc = { type: selectedDocType, file: e.target.files[0] }
      setNewManager({
        ...newManager,
        documents: [...newManager.documents, newDoc]
      })
      setSelectedDocType('')
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleRemoveDocument = (index: number) => {
    const updatedDocs = newManager.documents.filter((_, i) => i !== index)
    setNewManager({ ...newManager, documents: updatedDocs })
  }

  const handleRemove = (index: number) => {
    const updated = managers.filter((_, i) => i !== index)
    onChange(updated)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-md bg-slate-50 p-4 dark:bg-slate-800">
        <h4 className="mb-4 text-sm font-semibold text-slate-900 dark:text-slate-100">Add Senior Manager</h4>
        <div className="grid gap-4 md:grid-cols-2">
          <input
            placeholder="Full Name"
            value={newManager.fullName}
            onChange={(e) => setNewManager({ ...newManager, fullName: e.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          />
          <NationalitySelect
            value={newManager.nationality}
            onChange={(value) => setNewManager({ ...newManager, nationality: value })}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          />
          <input
            placeholder="Position / Title"
            value={newManager.position}
            onChange={(e) => setNewManager({ ...newManager, position: e.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          />
          <div className="md:col-span-2 space-y-4">
            <div className="rounded-md border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
              <h5 className="mb-3 text-sm font-medium text-slate-900 dark:text-slate-100">Upload Documents</h5>
              <div className="flex flex-col gap-3 md:flex-row">
                <select
                  value={selectedDocType}
                  onChange={(e) => setSelectedDocType(e.target.value)}
                  className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                >
                  <option value="">Select Document Type...</option>
                  {MANAGER_DOC_TYPES.map((type) => (
                    <option key={type} value={type} disabled={newManager.documents.some(d => d.type === type)}>
                      {type}
                    </option>
                  ))}
                </select>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleAddDocument}
                  disabled={!selectedDocType}
                  className="flex-1 text-xs text-slate-500 file:mr-4 file:rounded-full file:border-0 file:bg-emerald-50 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-emerald-700 hover:file:bg-emerald-100 disabled:opacity-50 dark:file:bg-emerald-900/20 dark:file:text-emerald-400"
                />
              </div>
              
              {newManager.documents.length > 0 && (
                <div className="mt-4 space-y-2">
                  {newManager.documents.map((doc, idx) => (
                    <div key={idx} className="flex items-center justify-between rounded bg-slate-50 px-3 py-2 text-sm dark:bg-slate-700/50">
                      <span className="text-slate-700 dark:text-slate-300">{doc.type}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-emerald-600 dark:text-emerald-400">{doc.file.name}</span>
                        <button
                          onClick={() => handleRemoveDocument(idx)}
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
          </div>
        </div>
        <button
          onClick={handleAdd}
          className="mt-4 rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Add Manager
        </button>
      </div>

      {managers.length > 0 && (
        <div className="overflow-hidden rounded-md border border-slate-200 dark:border-slate-700">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
            <thead className="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-500 dark:text-slate-400">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-500 dark:text-slate-400">Position</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-500 dark:text-slate-400">Documents</th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase text-slate-500 dark:text-slate-400">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-700 dark:bg-slate-900">
              {managers.map((m, idx) => (
                <tr key={idx}>
                  <td className="px-4 py-3 text-sm text-slate-900 dark:text-slate-100">{m.fullName}</td>
                  <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">{m.position}</td>
                  <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                    <span className={m.documents.length >= MANAGER_DOC_TYPES.length ? "text-emerald-600 dark:text-emerald-400" : "text-slate-500"}>
                      {m.documents.length}/{MANAGER_DOC_TYPES.length} Uploaded
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-sm">
                    <button onClick={() => handleRemove(idx)} className="text-red-600 hover:text-red-800 dark:text-red-400">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default SeniorManagerForm