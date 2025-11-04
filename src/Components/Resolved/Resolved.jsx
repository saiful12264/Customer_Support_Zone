import React from "react";
import ResolvedCard from "../ResolvedCard/ResolvedCard";

const Resolved = ({ completed }) => {
  return (
    <div className="bg-gray-100">
      <h1 className="text-[rgba(52,72,90,1)] font-inter text-[24px] font-semibold pt-5 pb-5">
        Resolved Task
      </h1>
      {completed.length ?
      completed.map(completedCard => <ResolvedCard completedCard={completedCard}></ResolvedCard>)
      
      : (
        <p className="text-[rgba(98,115,130,1)] font-inter text-[16px] font-normal">
          No resolved tasks yet.
        </p>
      )}
    </div>
  );
};

export default Resolved;
