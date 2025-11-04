import React, { useState } from "react";
import greenImg from "../../assets/Green.png";
import yellowImg from "../../assets/Yello.png";
import calendarImg from "../../assets/calender.png";
import { toast } from "react-toastify";

const CustomerTiCard = ({ Card, cardClick, setCardClick , completed}) => {
  const visitHanddle = () => {
    const newArray = [...cardClick, Card];
    setCardClick(newArray);
    toast("In Progress!!");

  };
  const { id, title, description, customer, priority, status, createdAt } =
    Card;
  const [isStatus, setIsStatus] = useState(status === "Open");

  return (
    <div
      onClick={visitHanddle}
      className="rounded-md shadow-md bg-white p-4 hover:cursor-pointer"
    >
      <div className="flex justify-between items-center mb-3">
        <h1 className="text-[rgba(0,25,49,1)] font-inter text-[18px] font-medium  ">
          {title}
        </h1>

        <div
          className={`rounded-[400px]  py-1 px-3 flex items-center gap-1 ${
            isStatus ? "bg-[rgba(185,248,207,1)]" : "bg-yellow-100"
          }`}
        >
          <img src={isStatus ? greenImg : yellowImg} alt="" />
          <p className=" text-center text-[rgba(11,94,6,1)] font-inter text-[16px] font-medium ">
            {status}
          </p>
        </div>
      </div>
      <div className="mb-4">
        <p className="font-inter font-normal text-[16px] text-[rgba(98,115,130,1)]   ">
          {description}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <p className="text-[rgba(98,115,130,1)] font-inter text-[14px] font-medium">
            {id}
          </p>
          <p className="text-[rgba(248,48,68,1)] font-inter text-[14px] font-medium">
            {priority}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-[rgba(98,115,130,1)] font-inter text-[14px] font-medium">
            {customer}
          </p>
          <div className="flex items-center gap-1">
            <img src={calendarImg} alt="" />
            <p className="text-[rgba(98,115,130,1)] font-inter text-[14px] font-medium">
              {createdAt}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerTiCard;
