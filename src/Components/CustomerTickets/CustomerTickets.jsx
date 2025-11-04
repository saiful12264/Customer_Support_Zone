import { use } from "react";
import CustomerTiCard from "../CustomerTiCard/CustomerTiCard";

const CustomerTickets = ({
  
  cardClick,
  setCardClick,
  completed,
  cardPromise,
}) => {
  // const cardPromise = use(fetchUser);

  // const cardPromise1 =  cardPromise.filter(item1 => completed.)

  return (
    <div className="bg-[rgba(245,245,245,1)]">
      <div className="max-w-[1440px] mx-auto">
        <h1 className="text-2xl font-inter text-[rgba(52,72,90,1)] font-semibold mb-4">
          Customer Tickets
        </h1>

        <div></div>
      </div>

      <div className="grid lg:grid-cols-2 max-w-[1440px] mx-auto gap-4">
        {cardPromise.map((Card, index) => (
          <CustomerTiCard
            Card={Card}
            cardClick={cardClick}
            setCardClick={setCardClick}
            completed={completed}
            key={index}
          ></CustomerTiCard>
        ))}
      </div>
    </div>
  );
};

export default CustomerTickets;
