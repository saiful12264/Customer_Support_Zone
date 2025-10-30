import React from "react";

const TaskCard = () => {
  return (
    <div className="rounded-sm shadow-[0px_4px_16px_0px_rgba(0,0,0,0.08)] bg-[rgba(255,255,255,1)] p-4">
      <h1 className="text-[rgba(0,25,49,1)] font-inter text-[18px] font-medium mb-4 sm:text-center lg:text-left">
        Payment Failed - Card Declined
      </h1>
      <button className="btn text-[rgba(255,255,255,1)] font-inter text-[16px] font-semibold rounded-sm bg-[rgba(2,165,59,1)] py-3 px-4 w-full">
        Complete
      </button>
    </div>
  );
};

export default TaskCard;
