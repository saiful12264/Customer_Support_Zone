import React from "react";
import TaskCard from "../TaskCard/TaskCard";

const Task = () => {
  return (
    <div className="bg-gray-100">
      <h1 className="text-[rgba(52,72,90,1)] font-inter text-[24px] font-semibold mb-5">
        Task Status
      </h1>
      <TaskCard></TaskCard>
    </div>
  );
};

export default Task;
