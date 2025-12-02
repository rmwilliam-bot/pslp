import React from "react";
import { useNavigate } from "react-router-dom";

interface TaskRow {
  id: string;
  applicant: string;
  type: "PSP License" | "EMI License" | "Product" | "Instrument";
  assignedDate: string;
  returnedDate?: string | null;
  status: "SUBMITTED" | "UNDER_REVIEW" | "RETURNED" | "COMPLETED";
  assignedTo: string;
}

interface Props {
  role: "Business Analyst" | "Supervisor";
  user: string;
}

const TaskReviewTable: React.FC<Props> = ({ role, user }) => {
  const navigate = useNavigate();

  // SAMPLE DATA
  const rows: TaskRow[] = [
    {
      id: "APP-PSP-001",
      applicant: "TechPay Solutions Ltd",
      type: "PSP License",
      assignedDate: "2025-02-10",
      status: "UNDER_REVIEW",
      assignedTo: "John Doe",
    },
    {
      id: "PROD-EMI-007",
      applicant: "SmartFinance Wallet",
      type: "Product",
      assignedDate: "2025-01-27",
      returnedDate: "2025-02-15",
      status: "RETURNED",
      assignedTo: "John Doe",
    },
    {
      id: "APP-EMI-003",
      applicant: "WorldMoney Microfinance",
      type: "EMI License",
      assignedDate: "2025-01-05",
      status: "COMPLETED",
      assignedTo: "Mary Smith",
    },
  ];

  const calculateDays = (assigned: string, returned?: string | null): number => {
    const today = new Date();
    const start = returned ? new Date(returned) : new Date(assigned);
    return Math.floor((+today - +start) / (1000 * 60 * 60 * 24));
  };

  const getColor = (days: number) => {
    if (days < 7) return "bg-red-500";
    if (days <= 15) return "bg-amber-500";
    return "bg-green-500";
  };

  return (
    <div className="rounded-xl border bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="px-4 py-3 border-b dark:border-slate-700 flex justify-between items-center">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Assigned Tasks for Review
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-300 border-b dark:border-slate-700">
            <tr>
              <th className="px-4 py-3 text-left">Task ID</th>
              <th className="px-4 py-3 text-left">Applicant</th>
              <th className="px-4 py-3 text-left">Task Type</th>
              <th className="px-4 py-3 text-left">Days</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y dark:divide-slate-700">
            {rows
              .filter(
                (r) => role === "Supervisor" || r.assignedTo === user
              )
              .map((row) => {
                const days = calculateDays(row.assignedDate, row.returnedDate);
                const canReview = row.assignedTo === user || role === "Supervisor";

                return (
                  <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/70">
                    <td className="px-4 py-3 font-medium">{row.id}</td>
                    <td className="px-4 py-3">{row.applicant}</td>
                    <td className="px-4 py-3">{row.type}</td>

                    <td className="px-4 py-3">
                      {row.status === "COMPLETED" ? (
                        "--"
                      ) : (
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-block h-3.5 w-3.5 rounded-full ${getColor(
                              days
                            )}`}
                          />
                          {days} days
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-3">
                      {row.status === "COMPLETED" ? (
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                          Completed
                        </span>
                      ) : (
                        row.status.replace("_", " ")
                      )}
                    </td>

                    <td className="px-4 py-3">
                      {canReview ? (
                        <button
                          onClick={() => navigate(`/review/${row.id}`)}
                          className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
                        >
                          Review
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400 dark:text-slate-600">
                          No Access
                        </span>
                      )}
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

export default TaskReviewTable;
