import React from "react";
import ActiveLicenseProductsTable from "../components/Dashboard/ActiveLicenseProductsTable";

const ActiveLicenseProductsPage: React.FC = () => {
  return (
    <div className="space-y-6 p-6">
      {/* PAGE HEADER */}
      <div>
        <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
          Active License Products Report
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          View all currently active PSP licenses and associated authorized products.
        </p>
      </div>

      {/* TABLE */}
      <ActiveLicenseProductsTable />
    </div>
  );
};

export default ActiveLicenseProductsPage;
