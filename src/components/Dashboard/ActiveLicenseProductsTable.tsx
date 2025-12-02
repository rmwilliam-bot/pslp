import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react"; // If lucide-react is available

interface Product {
  name: string;
}

interface ActiveLicense {
  institution: string;
  licenseNo: string;
  issuedDate: string;
  expiryDate: string;
  daysRemaining: number;
  products: Product[];
}

const ActiveLicenseProductsTable: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const rows: ActiveLicense[] = [
    {
      institution: "Airtel Money",
      licenseNo: "NBPSL-01",
      issuedDate: "15-Jan-2022",
      expiryDate: "14-Jan-2027",
      daysRemaining: 350,
      products: [
        { name: "Merchant Payments" },
        { name: "P2P Transfers" },
        { name: "Utility Bill Payments" },
      ],
    },
    {
      institution: "Vodacom M-Pesa",
      licenseNo: "NBPSL-02",
      issuedDate: "01-Nov-2021",
      expiryDate: "01-Nov-2026",
      daysRemaining: 200,
      products: [
        { name: "Airtime Top-Up" },
        { name: "Government Payments" },
      ],
    },
  ];

  const getColor = (days: number) => {
    if (days < 30) return "bg-red-500";
    if (days <= 60) return "bg-amber-500";
    return "bg-green-500";
  };

  return (
    <div className="rounded-xl border bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="px-4 py-3 border-b dark:border-slate-700">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Active Licenses & Registered Products
        </p>
      </div>

      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-300 border-b dark:border-slate-700">
          <tr>
            <th className="px-4 py-3 text-left"></th>
            <th className="px-4 py-3 text-left">Institution</th>
            <th className="px-4 py-3 text-left">License No.</th>
            <th className="px-4 py-3 text-left">Issued</th>
            <th className="px-4 py-3 text-left">Expiry</th>
            <th className="px-4 py-3 text-left">Days Remaining</th>
          </tr>
        </thead>

        <tbody className="divide-y dark:divide-slate-700">
          {rows.map((row, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <React.Fragment key={index}>
                <tr
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/70"
                >
                  <td className="px-4 py-3">
                    <button
                      onClick={() =>
                        setExpandedIndex(isExpanded ? null : index)
                      }
                      className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition"
                    >
                      {isExpanded ? (
                        <ChevronUp size={18} />
                      ) : (
                        <ChevronDown size={18} />
                      )}
                    </button>
                  </td>

                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">
                    {row.institution}
                  </td>

                  <td className="px-4 py-3 text-red-600 dark:text-red-400 font-semibold">
                    {row.licenseNo}
                  </td>

                  <td className="px-4 py-3">{row.issuedDate}</td>

                  <td className="px-4 py-3">{row.expiryDate}</td>

                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-block h-4 w-4 rounded-full ${getColor(
                          row.daysRemaining
                        )}`}
                      ></span>
                      {row.daysRemaining} days
                    </div>
                  </td>
                </tr>

                {isExpanded && (
                  <tr>
                    <td colSpan={6} className="px-8 py-3 bg-slate-50 dark:bg-slate-800/50">
                      <strong className="text-slate-700 dark:text-slate-300">
                        Products:
                      </strong>
                      <ul className="mt-2 text-slate-700 dark:text-slate-300 space-y-1">
                        {row.products.map((p, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="text-xs">•</span>
                            {p.name}
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ActiveLicenseProductsTable;
