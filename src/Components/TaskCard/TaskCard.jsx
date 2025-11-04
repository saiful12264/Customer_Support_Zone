import React from "react";
import { toast } from "react-toastify";

const TaskCard = ({
  element,
  completed,
  setCompleted,
  cardClick,
  setCardClick,
  cardPromise ,
  setCardPromise
}) => {
  const completedHandder = () => {
    // const newElement = [...completed, element];
    setCompleted((prevCompleted) => [...prevCompleted, element]);
    // const result = cardClick.filter(
    //   (items1) => !completed.some((items2) => items1.id === items2.id)
    // );
    setCardClick((prevCards) =>
      prevCards.filter((items1) => items1.id !== element.id)
    );
    const result = cardPromise.filter (items1 => items1.id !== element.id);

    setCardPromise(result);
    toast("Completed!!");
  };
  return (
    <div className="rounded-sm shadow-[0px_4px_16px_0px_rgba(0,0,0,0.08)] bg-[rgba(255,255,255,1)] p-4 mt-3">
      <h1 className="text-[rgba(0,25,49,1)] font-inter text-[18px] font-medium mb-4 sm:text-center lg:text-left">
        {element.title}
      </h1>
      <button
        onClick={() => {
          completedHandder();
        }}
        className="btn text-[rgba(255,255,255,1)] font-inter text-[16px] font-semibold rounded-sm bg-[rgba(2,165,59,1)] py-3 px-4 w-full"
      >
        Complete
      </button>
    </div>
  );
};

export default TaskCard;
