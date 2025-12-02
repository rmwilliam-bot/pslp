import React from "react";
import TaskReviewTable from "../components/Dashboard/TaskReviewTable";

const TaskReviewPage: React.FC = () => {
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
        Task Review Dashboard
      </h1>
      <TaskReviewTable role="Business Analyst" user="John Doe" />
    </div>
  );
};

export default TaskReviewPage;
