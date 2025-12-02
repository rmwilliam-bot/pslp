import React from "react";
import ApplicationProgressTable from "../components/Dashboard/ApplicationProgressTable";

const PspApplicationProgressPage: React.FC = () => {
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
        PSP License Applications Tracking
      </h1>
      <ApplicationProgressTable />
    </div>
  );
};

export default PspApplicationProgressPage;
