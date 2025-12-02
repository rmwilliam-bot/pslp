import React, { useState } from 'react'
import NationalitySelect from './NationalitySelect'

interface ShareholderDocument {
  type: string
  file: File
}

interface Shareholder {
  type: 'Individual' | 'Entity'
  fullName: string
  nationality: string
  residency: string
  idType: string
  idNumber: string
  shares: string
  documents: ShareholderDocument[]
}

interface ShareholderFormProps {
  shareholders: Shareholder[]
  onChange: (shareholders: Shareholder[]) => void
  formType: string // 'Form B' or 'Form E'
}

const INDIVIDUAL_DOC_TYPES = [
  "Form B - Fit & Proper",
  "Character Reference Letters",
  "Police Clearance Certificate",
  "Credit Bureau Report",
  "Curriculum Vitae",
  "Academic & Professional Certificates",
  "Passport / NIDA"
]

const FOREIGN_COMPANY_DOC_TYPES = [
  "Foreign Company Certificate of Incorporation",
  "Foreign Company Share Certificate",
  "Foreign Company Shareholders & Directors Details"
]

const LOCAL_COMPANY_DOC_TYPES = [
  "Certificate of Incorporation",
  "Memorandum & Articles of Association",
  "TIN Certificate",
  "Business License",
  "Board Resolution"
]

const ShareholderForm: React.FC<ShareholderFormProps> = ({ shareholders, onChange, formType }) => {
  const [newShareholder, setNewShareholder] = useState<Shareholder>({
    type: 'Individual',
    fullName: '',
    nationality: '',
    residency: '',
    idType: 'National ID',
    idNumber: '',
    shares: '',
    documents: [],
  })

  const [selectedDocType, setSelectedDocType] = useState('')
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const isEntity = newShareholder.type === 'Entity'
  const isForeign = isEntity && newShareholder.nationality !== 'Tanzania'
  
  let currentDocTypes = INDIVIDUAL_DOC_TYPES
  if (isEntity) {
    currentDocTypes = isForeign ? FOREIGN_COMPANY_DOC_TYPES : LOCAL_COMPANY_DOC_TYPES
  }

  const handleAdd = () => {
    if (newShareholder.fullName && newShareholder.shares) {
      onChange([...shareholders, newShareholder])
      setNewShareholder({
        type: 'Individual',
        fullName: '',
        nationality: '',
        residency: '',
        idType: 'National ID',
        idNumber: '',
        shares: '',
        documents: [],
      })
      setSelectedDocType('')
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleAddDocument = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && selectedDocType) {
      const newDoc = { type: selectedDocType, file: e.target.files[0] }
      setNewShareholder({
        ...newShareholder,
        documents: [...newShareholder.documents, newDoc]
      })
      setSelectedDocType('')
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleRemoveDocument = (index: number) => {
    const updatedDocs = newShareholder.documents.filter((_, i) => i !== index)
    setNewShareholder({ ...newShareholder, documents: updatedDocs })
  }

  const handleRemove = (index: number) => {
    const updated = shareholders.filter((_, i) => i !== index)
    onChange(updated)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-md bg-slate-50 p-4 dark:bg-slate-800">
        <h4 className="mb-4 text-sm font-semibold text-slate-900 dark:text-slate-100">Add New Shareholder</h4>
        
        <div className="mb-4 flex gap-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={newShareholder.type === 'Individual'}
              onChange={() => setNewShareholder({ ...newShareholder, type: 'Individual', idType: 'National ID' })}
              className="text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-sm text-slate-700 dark:text-slate-300">Individual</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={newShareholder.type === 'Entity'}
              onChange={() => setNewShareholder({ ...newShareholder, type: 'Entity', idType: 'Company Reg No' })}
              className="text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-sm text-slate-700 dark:text-slate-300">Entity</span>
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <input
            placeholder={newShareholder.type === 'Entity' ? "Entity Name" : "Full Name"}
            value={newShareholder.fullName}
            onChange={(e) => setNewShareholder({ ...newShareholder, fullName: e.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          />
          
          <NationalitySelect
            value={newShareholder.nationality}
            onChange={(value) => setNewShareholder({ ...newShareholder, nationality: value })}
            placeholder={newShareholder.type === 'Entity' ? "Country of Registration" : "Nationality"}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          />

          <input
            placeholder="Country of Residence"
            value={newShareholder.residency}
            onChange={(e) => setNewShareholder({ ...newShareholder, residency: e.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          />
          <div className="flex gap-2">
            <select
              value={newShareholder.idType}
              onChange={(e) => setNewShareholder({ ...newShareholder, idType: e.target.value })}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
            >
              {newShareholder.type === 'Individual' ? (
                <>
                  <option>National ID</option>
                  <option>Passport</option>
                </>
              ) : (
                <option>Company Reg No</option>
              )}
            </select>
            <input
              placeholder="ID Number"
              value={newShareholder.idNumber}
              onChange={(e) => setNewShareholder({ ...newShareholder, idNumber: e.target.value })}
              className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
            />
          </div>
          <input
            placeholder="% Shares Owned"
            type="number"
            value={newShareholder.shares}
            onChange={(e) => setNewShareholder({ ...newShareholder, shares: e.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          />
        </div>
        <div className="md:col-span-2 space-y-4">
          <div className="rounded-md border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
            <h5 className="mb-3 text-sm font-medium text-slate-900 dark:text-slate-100">
              Upload Documents {isEntity ? (isForeign ? '(Foreign Company)' : '(Local Company)') : '(Individual)'}
            </h5>
            <div className="flex flex-col gap-3 md:flex-row">
              <select
                value={selectedDocType}
                onChange={(e) => setSelectedDocType(e.target.value)}
                className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
              >
                <option value="">Select Document Type...</option>
                {currentDocTypes.map((type) => (
                  <option key={type} value={type} disabled={newShareholder.documents.some(d => d.type === type)}>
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
            
            {newShareholder.documents.length > 0 && (
              <div className="mt-4 space-y-2">
                {newShareholder.documents.map((doc, idx) => (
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
        <button
          onClick={handleAdd}
          className="mt-4 rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Add Shareholder
        </button>
      </div>

      {shareholders.length > 0 && (
        <div className="overflow-hidden rounded-md border border-slate-200 dark:border-slate-700">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
            <thead className="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-500 dark:text-slate-400">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-500 dark:text-slate-400">Nationality</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-500 dark:text-slate-400">Shares</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-500 dark:text-slate-400">Documents</th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase text-slate-500 dark:text-slate-400">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-700 dark:bg-slate-900">
              {shareholders.map((s, idx) => {
                const isEntity = s.type === 'Entity'
                const isForeign = isEntity && s.nationality !== 'Tanzania'
                let requiredDocs = INDIVIDUAL_DOC_TYPES.length
                if (isEntity) {
                  requiredDocs = isForeign ? FOREIGN_COMPANY_DOC_TYPES.length : LOCAL_COMPANY_DOC_TYPES.length
                }
                
                return (
                  <tr key={idx}>
                    <td className="px-4 py-3 text-sm text-slate-900 dark:text-slate-100">
                      <div>{s.fullName}</div>
                      <div className="text-xs text-slate-500">{s.type}</div>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">{s.nationality}</td>
                    <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">{s.shares}%</td>
                    <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                      <span className={s.documents.length >= requiredDocs ? "text-emerald-600 dark:text-emerald-400" : "text-slate-500"}>
                        {s.documents.length}/{requiredDocs} Uploaded
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right text-sm">
                      <button onClick={() => handleRemove(idx)} className="text-red-600 hover:text-red-800 dark:text-red-400">Remove</button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default ShareholderForm