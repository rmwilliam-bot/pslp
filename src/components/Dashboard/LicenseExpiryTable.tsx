import React from "react";
import { useNavigate } from "react-router-dom";

interface LicenseRow {
  institution: string;
  licenseNo: string;
  issuedDate: string;
  expiryDate: string;
  daysRemaining: number;
}

const LicenseExpiryTable: React.FC = () => {
  const navigate = useNavigate();

  // SAMPLE DATA — Verified final template
  const rows: LicenseRow[] = [
    {
      institution: "Zanzibar Telecom PLC",
      licenseNo: "NBPSL-09",
      issuedDate: "07-Mar-2023",
      expiryDate: "21-Dec-2025",
      daysRemaining: 20
    },
    {
      institution: "WorldRemit (Tanzania) Ltd",
      licenseNo: "NBPSL-15",
      issuedDate: "23-Sep-2023",
      expiryDate: "15-Jan-2026",
      daysRemaining: 45
    },
    {
      institution: "Example PSP Limited",
      licenseNo: "NBPSL-21",
      issuedDate: "19-Jul-2024",
      expiryDate: "19-Jun-2026",
      daysRemaining: 200
    }
  ];

  const getBulletColor = (days: number) => {
    if (days < 30) return "bg-red-500";
    if (days <= 60) return "bg-amber-500";
    return "bg-emerald-500";
  };

  return (
    <div className="rounded-xl border bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-center justify-between px-4 py-3">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          License Expiry Overview
        </p>
        <button
          onClick={() => navigate("/licenses")}
          className="text-xs font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
        >
          View All Licenses
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border-t text-sm dark:border-slate-700">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-300">
            <tr>
              <th className="px-4 py-3 text-left">Institution</th>
              <th className="px-4 py-3 text-left">License No.</th>
              <th className="px-4 py-3 text-left">Issued Date</th>
              <th className="px-4 py-3 text-left">Expiry Date</th>
              <th className="px-4 py-3 text-left">Days Remaining</th>
            </tr>
          </thead>

          <tbody className="divide-y dark:divide-slate-700">
            {rows.map((row, index) => (
              <tr
                key={index}
                className="group hover:bg-slate-50 dark:hover:bg-slate-800/70"
              >
                <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">
                  {row.institution}
                </td>

                <td className="px-4 py-3 text-red-600 dark:text-red-400 font-semibold">
                  {row.licenseNo}
                </td>

                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  {row.issuedDate}
                </td>

                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  {row.expiryDate}
                </td>

                <td className="px-4 py-3">
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <span
                      className={`inline-block h-4 w-4 rounded-full ${getBulletColor(
                        row.daysRemaining
                      )}`}
                    ></span>
                    <span className="font-medium whitespace-nowrap">
                      {row.daysRemaining} days
                    </span>
                  </div>
                </td>
              </tr>
            ))}

            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-4 text-slate-500 dark:text-slate-400"
                >
                  No license records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LicenseExpiryTable;
