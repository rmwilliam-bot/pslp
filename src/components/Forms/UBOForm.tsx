import React, { useState } from 'react'

interface UBO {
  fullName: string
  nationality: string
  residency: string
  idType: string
  idNumber: string
  percentage: string
}

interface UBOFormProps {
  ubos: UBO[]
  onChange: (ubos: UBO[]) => void
}

const UBOForm: React.FC<UBOFormProps> = ({ ubos, onChange }) => {
  const [newUBO, setNewUBO] = useState<UBO>({
    fullName: '',
    nationality: '',
    residency: '',
    idType: 'National ID',
    idNumber: '',
    percentage: '',
  })

  const handleAdd = () => {
    if (newUBO.fullName && newUBO.percentage) {
      onChange([...ubos, newUBO])
      setNewUBO({
        fullName: '',
        nationality: '',
        residency: '',
        idType: 'National ID',
        idNumber: '',
        percentage: '',
      })
    }
  }

  const handleRemove = (index: number) => {
    const updated = ubos.filter((_, i) => i !== index)
    onChange(updated)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-md bg-slate-50 p-4 dark:bg-slate-800">
        <h4 className="mb-4 text-sm font-semibold text-slate-900 dark:text-slate-100">Add Beneficial Owner</h4>
        <div className="grid gap-4 md:grid-cols-2">
          <input
            placeholder="Full Name"
            value={newUBO.fullName}
            onChange={(e) => setNewUBO({ ...newUBO, fullName: e.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          />
          <input
            placeholder="Nationality"
            value={newUBO.nationality}
            onChange={(e) => setNewUBO({ ...newUBO, nationality: e.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          />
          <input
            placeholder="Country of Residence"
            value={newUBO.residency}
            onChange={(e) => setNewUBO({ ...newUBO, residency: e.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          />
          <div className="flex gap-2">
            <select
              value={newUBO.idType}
              onChange={(e) => setNewUBO({ ...newUBO, idType: e.target.value })}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
            >
              <option>National ID</option>
              <option>Passport</option>
            </select>
            <input
              placeholder="ID Number"
              value={newUBO.idNumber}
              onChange={(e) => setNewUBO({ ...newUBO, idNumber: e.target.value })}
              className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
            />
          </div>
          <input
            placeholder="% Ownership/Control"
            type="number"
            value={newUBO.percentage}
            onChange={(e) => setNewUBO({ ...newUBO, percentage: e.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          />
        </div>
        <button
          onClick={handleAdd}
          className="mt-4 rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Add UBO
        </button>
      </div>

      {ubos.length > 0 && (
        <div className="overflow-hidden rounded-md border border-slate-200 dark:border-slate-700">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
            <thead className="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-500 dark:text-slate-400">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-500 dark:text-slate-400">Nationality</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-500 dark:text-slate-400">Ownership</th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase text-slate-500 dark:text-slate-400">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-700 dark:bg-slate-900">
              {ubos.map((u, idx) => (
                <tr key={idx}>
                  <td className="px-4 py-3 text-sm text-slate-900 dark:text-slate-100">{u.fullName}</td>
                  <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">{u.nationality}</td>
                  <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">{u.percentage}%</td>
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

export default UBOForm