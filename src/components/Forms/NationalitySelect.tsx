import React from 'react'

const COUNTRIES = [
  "Tanzania",
  "Kenya",
  "Uganda",
  "Rwanda",
  "Burundi",
  "South Sudan",
  "Democratic Republic of the Congo",
  "United States",
  "United Kingdom",
  "China",
  "India",
  "South Africa",
  "Nigeria",
  "Egypt",
  "Germany",
  "France",
  "Japan",
  "Canada",
  "Australia",
  "United Arab Emirates",
  "Saudi Arabia",
  "Brazil",
  "Russia",
  "Italy",
  "Spain",
  "Netherlands",
  "Sweden",
  "Switzerland",
  "Norway",
  "Denmark",
  "Finland",
  "Belgium",
  "Austria",
  "Poland",
  "Turkey",
  "Israel",
  "Singapore",
  "Malaysia",
  "Thailand",
  "Vietnam",
  "Indonesia",
  "Philippines",
  "South Korea",
  "New Zealand",
  "Mexico",
  "Argentina",
  "Chile",
  "Colombia",
  "Peru",
  "Ghana",
  "Ethiopia",
  "Morocco",
  "Algeria",
  "Tunisia",
  "Zambia",
  "Zimbabwe",
  "Malawi",
  "Mozambique",
  "Botswana",
  "Namibia",
  "Angola",
  "Mauritius",
  "Seychelles",
  "Somalia",
  "Djibouti",
  "Eritrea",
  "Sudan",
  "Other"
]

interface NationalitySelectProps {
  value: string
  onChange: (value: string) => void
  className?: string
  placeholder?: string
  disabled?: boolean
}

const NationalitySelect: React.FC<NationalitySelectProps> = ({ 
  value, 
  onChange, 
  className, 
  placeholder = "Select Nationality",
  disabled = false
}) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={className}
      disabled={disabled}
    >
      <option value="">{placeholder}</option>
      {COUNTRIES.map((country) => (
        <option key={country} value={country}>
          {country}
        </option>
      ))}
    </select>
  )
}

export default NationalitySelect