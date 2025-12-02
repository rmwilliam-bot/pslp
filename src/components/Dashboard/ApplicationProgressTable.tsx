import React from "react";

interface PspApplicationRow {
  institution: string;
  assignedDate: string;
  returnedDate?: string | null;
  handlingStaff: string;
  status: "IN_PROGRESS" | "COMPLETED";
}

const ApplicationProgressTable: React.FC = () => {
  // SAMPLE DATA
  const rows: PspApplicationRow[] = [
    {
      institution: "Danadana Finance Tanzania Limited",
      assignedDate: "2025-01-10",
      returnedDate: "2025-02-18",
      handlingStaff: "Kidee",
      status: "IN_PROGRESS",
    },
    {
      institution: "Rezatopay Limited",
      assignedDate: "2025-01-05",
      returnedDate: undefined,
      handlingStaff: "Mwanahamisi",
      status: "IN_PROGRESS",
    },
    {
      institution: "Trade Lance",
      assignedDate: "2024-12-01",
      returnedDate: null,
      handlingStaff: "Mwakasiitu",
      status: "COMPLETED",
    },
  ];

  const calculateDays = (assigned: string, returned?: string | null): number => {
    const today = new Date();
    const start = returned ? new Date(returned) : new Date(assigned);
    return Math.floor((+today - +start) / (1000 * 60 * 60 * 24));
  };

  const getStatusColor = (days: number) => {
    if (days < 30) return "bg-green-500";
    if (days <= 60) return "bg-amber-500";
    return "bg-red-500";
  };

  return (
    <div className="rounded-xl border bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="px-4 py-3 border-b dark:border-slate-700">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          PSP License Applications in Progress
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-300 border-b dark:border-slate-700">
            <tr>
              <th className="px-4 py-3 text-left">Institution</th>
              <th className="px-4 py-3 text-left">Assigned Date</th>
              <th className="px-4 py-3 text-left">Returned for Modification</th>
              <th className="px-4 py-3 text-left">Days</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Handling Staff</th>
            </tr>
          </thead>

          <tbody className="divide-y dark:divide-slate-700">
            {rows.map((row, index) => {
              const days = calculateDays(row.assignedDate, row.returnedDate);

              return (
                <tr key={index} className="hover:bg-slate-50 dark:hover:bg-slate-800/70">
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">
                    {row.institution}
                  </td>

                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                    {new Date(row.assignedDate).toLocaleDateString("en-GB")}
                  </td>

                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                    {row.returnedDate
                      ? new Date(row.returnedDate).toLocaleDateString("en-GB")
                      : "—"}
                  </td>

                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                    {days}
                  </td>

                  <td className="px-4 py-3">
                    {row.status === "COMPLETED" ? (
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        Completed
                      </span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-block w-3.5 h-3.5 rounded-full ${getStatusColor(
                            days
                          )}`}
                        />
                        <span className="text-slate-700 dark:text-slate-300">
                          In Progress
                        </span>
                      </div>
                    )}
                  </td>

                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                    {row.handlingStaff}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ApplicationProgressTable;
