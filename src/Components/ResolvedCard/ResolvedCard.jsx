import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faCheckCircle } from "@fortawesome/free-solid-svg-icons";

const ResolvedCard = ({ completedCard }) => {
  return (
    <div className="rounded-sm shadow-[0px_4px_16px_0px_rgba(0,0,0,0.08)] bg-green-100 p-4 mt-3">
      <h1 className="text-[rgba(0,25,49,1)] font-inter text-[18px] font-medium mb-4 sm:text-center lg:text-left">
        {completedCard.title}
      </h1>
      <p className=" text-green-400 font-inter text-[16px] font-semibold rounded-sm  py-3 px-4 w-full text-center">
        <FontAwesomeIcon
          icon={faCheckCircle}
          style={{ color: "green" }}
          size="lg"
        />
        Completed
      </p>
    </div>
  );
};

export default ResolvedCard;
