import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useToast } from '../context/ToastContext'
import DirectorForm from '../components/Forms/DirectorForm'
import ShareholderForm from '../components/Forms/ShareholderForm'
import UBOForm from '../components/Forms/UBOForm'
import SeniorManagerForm from '../components/Forms/SeniorManagerForm'
import DocumentUploadForm from '../components/Forms/DocumentUploadForm'
import RichTextEditor from '../components/Forms/RichTextEditor'

type ApplicationType = 'PSP' | 'EMI' | 'PRODUCT'

const BUSINESS_SECTIONS = [
  'Payment Systems Participation',
  'Payment System Service Intended Description',
  'Process flow Description'
]

const ApplicationFormPage: React.FC = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { showToast } = useToast()
  const [step, setStep] = useState(1)
  const [appType, setAppType] = useState<ApplicationType>('PSP')
  const [activeSection, setActiveSection] = useState(BUSINESS_SECTIONS[0])
  
  // Mock existing licenses check
  const hasPSPLicense = false // Change to true to test EMI/Product flow

  const [formData, setFormData] = useState({
    // Applicant Details (from 'applicants' table)
    legalName: '',
    tradeName: '',
    incorporationNumber: '',
    dateOfIncorporation: '',
    tin: '',
    paidUpCapital: '',
    registeredAddress: '',
    headOfficeAddress: '',
    contactEmail: '',
    contactPhone: '',
    
    // Directors (from 'directors' table)
    directors: [] as any[],
    
    // Shareholders (from 'shareholders' table)
    shareholders: [] as any[],
    
    // UBOs (from 'ubos' table)
    ubos: [] as any[],

    // Senior Managers
    seniorManagers: [] as any[],

    descriptions: BUSINESS_SECTIONS.reduce((acc, section) => ({ ...acc, [section]: '' }), {} as Record<string, string>),
    documents: [] as any[],
  })

  React.useEffect(() => {
    const applicationId = searchParams.get('id')
    if (applicationId) {
      // Mock loading data
      // In a real app, fetch data from API using applicationId
      setFormData(prev => ({
        ...prev,
        legalName: 'Tech Solutions Ltd',
        tradeName: 'TechPay',
        incorporationNumber: '123456789',
        dateOfIncorporation: '2020-01-01',
        tin: '999-888-777',
        paidUpCapital: '500000000',
        registeredAddress: '123 Tech Street, Dar es Salaam',
        headOfficeAddress: '123 Tech Street, Dar es Salaam',
        contactEmail: 'info@techpay.co.tz',
        contactPhone: '+255 700 000 000',
        directors: [
          {
            fullName: 'John Doe',
            nationality: 'Tanzania',
            residency: 'Tanzania',
            idType: 'National ID',
            idNumber: '123456789012',
            documents: []
          }
        ],
        shareholders: [
          {
            type: 'Individual',
            fullName: 'Jane Doe',
            nationality: 'Tanzania',
            residency: 'Tanzania',
            idType: 'National ID',
            idNumber: '987654321098',
            shares: '100',
            documents: []
          }
        ]
      }))
      
      // Determine app type from ID or fetched data
      if (applicationId.includes('EMI')) setAppType('EMI')
      else if (applicationId.includes('PROD')) setAppType('PRODUCT')
      else setAppType('PSP')

      // Skip to step 2 if editing
      setStep(2)
    }
  }, [searchParams])

  const handleTypeSelect = (type: ApplicationType) => {
    if ((type === 'EMI' || type === 'PRODUCT') && !hasPSPLicense) {
      showToast('You must have an active PSP License to apply for this.', 'warning')
      return
    }
    setAppType(type)
    setStep(2)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData(prev => ({
        ...prev,
        documents: [...prev.documents, ...Array.from(e.target.files || [])]
      }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // API call would go here
    console.log('Submitting:', { appType, formData })
    showToast('Application Submitted Successfully!', 'success')
    navigate('/applicant')
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          New Application
        </h2>
        <p className="text-slate-500 dark:text-slate-400">
          Step {step} of 6: {
            step === 1 ? 'Select Application Type' :
            step === 2 ? 'Company Profile' :
            step === 3 ? 'Directors & Management' :
            step === 4 ? 'Shareholders & Beneficial Owners' :
            step === 5 ? 'Business Description' :
            'Documents'
          }
        </p>
      </div>

      {/* Step 1: Type Selection */}
      {step === 1 && (
        <div className="grid gap-6 md:grid-cols-3">
          <div 
            onClick={() => handleTypeSelect('PSP')}
            className="cursor-pointer rounded-xl border-2 border-slate-200 bg-white p-6 hover:border-emerald-500 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-emerald-500 dark:hover:bg-emerald-900/20"
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">PSP License</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Payment System Provider License. Required for all other services.
            </p>
          </div>

          <div 
            onClick={() => handleTypeSelect('EMI')}
            className={`cursor-pointer rounded-xl border-2 p-6 ${
              hasPSPLicense 
                ? 'border-slate-200 bg-white hover:border-emerald-500 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900' 
                : 'cursor-not-allowed border-slate-100 bg-slate-50 opacity-60 dark:border-slate-800 dark:bg-slate-900'
            }`}
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">EMI License</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Electronic Money Issuer. Requires active PSP License.
            </p>
            {!hasPSPLicense && (
              <span className="mt-3 inline-block rounded bg-slate-200 px-2 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                Requires PSP License
              </span>
            )}
          </div>

          <div 
            onClick={() => handleTypeSelect('PRODUCT')}
            className={`cursor-pointer rounded-xl border-2 p-6 ${
              hasPSPLicense 
                ? 'border-slate-200 bg-white hover:border-emerald-500 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900' 
                : 'cursor-not-allowed border-slate-100 bg-slate-50 opacity-60 dark:border-slate-800 dark:bg-slate-900'
            }`}
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Product Approval</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Approval for new payment instruments or products.
            </p>
            {!hasPSPLicense && (
              <span className="mt-3 inline-block rounded bg-slate-200 px-2 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                Requires PSP License
              </span>
            )}
          </div>
        </div>
      )}

      {/* Step 2: Profile */}
      {step === 2 && (
        <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <h3 className="mb-6 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Applicant Profile
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Legal Name</label>
              <input
                name="legalName"
                value={formData.legalName}
                onChange={handleInputChange}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                placeholder="Registered Company Name"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Trade Name</label>
              <input
                name="tradeName"
                value={formData.tradeName}
                onChange={handleInputChange}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                placeholder="Trading As (if different)"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Incorporation Number</label>
              <input
                name="incorporationNumber"
                value={formData.incorporationNumber}
                onChange={handleInputChange}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                placeholder="BRELA Certificate Number"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Date of Incorporation</label>
              <input
                type="date"
                name="dateOfIncorporation"
                value={formData.dateOfIncorporation}
                onChange={handleInputChange}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">TIN</label>
              <input
                name="tin"
                value={formData.tin}
                onChange={handleInputChange}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                placeholder="Tax Identification Number"
              />
            </div>
            {appType === 'EMI' && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Paid-up Capital (TZS)</label>
                <input
                  name="paidUpCapital"
                  value={formData.paidUpCapital}
                  onChange={handleInputChange}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                  placeholder="Minimum capital requirement"
                />
              </div>
            )}
            <div className="col-span-2 space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Registered Address</label>
              <input
                name="registeredAddress"
                value={formData.registeredAddress}
                onChange={handleInputChange}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                placeholder="Physical location of registered office"
              />
            </div>
            <div className="col-span-2 space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Head Office Address</label>
              <input
                name="headOfficeAddress"
                value={formData.headOfficeAddress}
                onChange={handleInputChange}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                placeholder="Physical location of head office (if different)"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Contact Email</label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleInputChange}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                placeholder="Official contact email"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Contact Phone</label>
              <input
                type="tel"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleInputChange}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                placeholder="Official contact phone"
              />
            </div>
          </div>
          <div className="mt-8 flex justify-end gap-3">
            <button
              onClick={() => setStep(1)}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Next: Directors & Management
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Directors & Shareholders */}
      {step === 3 && (
        <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <h3 className="mb-6 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Directors & Management
          </h3>
          <div className="space-y-8">
            <div className="rounded-md bg-slate-50 p-4 dark:bg-slate-800">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Please provide details of all Directors and Senior Managers.
              </p>
            </div>
            
            <div>
              <h4 className="mb-4 text-md font-medium text-slate-800 dark:text-slate-200">Directors</h4>
              <DirectorForm
                directors={formData.directors}
                onChange={(directors) => setFormData(prev => ({ ...prev, directors }))}
                formType={appType === 'PSP' ? 'Form B' : 'Form E'}
              />
            </div>

            <div className="border-t pt-6 dark:border-slate-700">
              <h4 className="mb-4 text-md font-medium text-slate-800 dark:text-slate-200">Senior Managers</h4>
              <SeniorManagerForm
                managers={formData.seniorManagers}
                onChange={(seniorManagers) => setFormData(prev => ({ ...prev, seniorManagers }))}
                formType={appType === 'PSP' ? 'Form B' : 'Form E'}
              />
            </div>
          </div>
          <div className="mt-8 flex justify-end gap-3">
            <button
              onClick={() => setStep(2)}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Back
            </button>
            <button
              onClick={() => setStep(4)}
              className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Next: Shareholders & Beneficial Owners
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Beneficial Owners */}
      {step === 4 && (
        <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <h3 className="mb-6 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Shareholders & Beneficial Owners
          </h3>
          <div className="space-y-8">
            <div className="rounded-md bg-slate-50 p-4 dark:bg-slate-800">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Please provide details of Shareholders and Ultimate Beneficial Owners (UBOs).
              </p>
            </div>

            <div>
              <h4 className="mb-4 text-md font-medium text-slate-800 dark:text-slate-200">Shareholders</h4>
              <ShareholderForm
                shareholders={formData.shareholders}
                onChange={(shareholders) => setFormData(prev => ({ ...prev, shareholders }))}
                formType={appType === 'PSP' ? 'Form B' : 'Form E'}
              />
            </div>
            
            <div className="border-t pt-6 dark:border-slate-700">
              <h4 className="mb-4 text-md font-medium text-slate-800 dark:text-slate-200">Ultimate Beneficial Owners (UBOs)</h4>
              <UBOForm
                ubos={formData.ubos}
                onChange={(ubos) => setFormData(prev => ({ ...prev, ubos }))}
              />
            </div>
          </div>
          <div className="mt-8 flex justify-end gap-3">
            <button
              onClick={() => setStep(3)}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Back
            </button>
            <button
              onClick={() => setStep(5)}
              className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Next: Business Description
            </button>
          </div>
        </div>
      )}

      {/* Step 5: Business Description */}
      {step === 5 && (
        <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <h3 className="mb-6 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Business Description
          </h3>
          
          <div className="grid gap-6 lg:grid-cols-4">
            {/* Section List */}
            <div className="space-y-2 lg:col-span-1">
              {BUSINESS_SECTIONS.map((section) => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`w-full rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ${
                    activeSection === section
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
                      : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{section}</span>
                    {formData.descriptions[section] && (
                      <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Editor Area */}
            <div className="lg:col-span-3">
              <div className="space-y-4">
                <div>
                  <h4 className="text-md font-medium text-slate-900 dark:text-slate-100">
                    {activeSection}
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {activeSection === 'Payment Systems Participation'
                      ? 'Provide in detail the plan to participate in domestic or/or foreign payment system'
                      : 'Provide a detailed description for this section.'}
                  </p>
                </div>
                
                <RichTextEditor
                  value={formData.descriptions[activeSection]}
                  onChange={(value) => setFormData(prev => ({
                    ...prev,
                    descriptions: {
                      ...prev.descriptions,
                      [activeSection]: value
                    }
                  }))}
                  placeholder={`Enter details for ${activeSection}...`}
                  rows={12}
                />

                <div className="flex justify-end">
                  <button
                    className="rounded-md bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    onClick={() => {
                      // In a real app, this might trigger an API save
                      // For now, the state is already updated via onChange
                      showToast(`Saved content for ${activeSection}`, 'success')
                      
                      const currentIndex = BUSINESS_SECTIONS.indexOf(activeSection)
                      if (currentIndex < BUSINESS_SECTIONS.length - 1) {
                        setActiveSection(BUSINESS_SECTIONS[currentIndex + 1])
                      }
                    }}
                  >
                    Save & Next
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end gap-3">
            <button
              onClick={() => setStep(4)}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Back
            </button>
            <button
              onClick={() => setStep(6)}
              className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Next: Documents
            </button>
          </div>
        </div>
      )}

      {/* Step 6: Documents */}
      {step === 6 && (
        <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <h3 className="mb-6 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Documents
          </h3>
          
          <DocumentUploadForm
            documents={formData.documents}
            onChange={(documents) => setFormData(prev => ({ ...prev, documents }))}
          />

          <div className="mt-8 flex justify-end gap-3">
            <button
              onClick={() => setStep(5)}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              className="rounded-md bg-emerald-600 px-6 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Submit Application
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ApplicationFormPage