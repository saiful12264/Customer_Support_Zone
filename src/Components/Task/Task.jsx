import TaskCard from "../TaskCard/TaskCard";

const Task = ({ cardClick, setCardClick, completed, setCompleted ,cardPromise ,setCardPromise}) => {
  return (
    <div className="bg-gray-100">
      <h1 className="text-[rgba(52,72,90,1)] font-inter text-[24px] font-semibold mb-5">
        Task Status
      </h1>
      {cardClick.length ? (
        cardClick.map((element, index) => (
          <TaskCard
            element={element}
            completed={completed}
            setCompleted={setCompleted}
            cardClick = {cardClick}
            setCardClick={setCardClick}
            cardPromise = {cardPromise}
            setCardPromise = {setCardPromise}
            key={index}
          ></TaskCard>
        ))
      ) : (
        <p className="text-[rgba(98,115,130,1)] font-inter text-[16px] font-normal">
          Select a ticket to add to Task Status
        </p>
      )}
    </div>
  );
};

export default Task;
