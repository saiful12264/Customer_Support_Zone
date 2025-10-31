import React from "react";
import BannerImg from "../../assets/vector1.png";

const Banner = ({cardClick}) => {
  return (
    <div className="bg-[rgba(245,245,245,1)] p-20">
      <div className="max-w-[1440px] mx-auto  flex justify-between items-center w-full gap-6">
        <div className="relative  left_side rounded-lg bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] flex justify-evenly items-center h-[250px] p-10 flex-1">
          <div>
            <img
              className="absolute left-0 top-0 opacity-30 "
              src={BannerImg}
              alt=""
            />
          </div>
          <div>
            <p className="text-[rgba(255,255,255,1)] font-inter text-[24px] font-normal text-center ">
              In-Progress
            </p>
            <h1 className="tracking-[-0.02em] text-[rgba(255,255,255,1)] font-inter text-[60px] font-semibold text-center">
              {cardClick.length}
            </h1>
          </div>
          <div>
            <img
              className="absolute right-0 top-0 opacity-30 scale-x-[-1]"
              src={BannerImg}
              alt=""
            />
          </div>
        </div>
        <div className="relative left_side rounded-lg bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] flex justify-evenly items-center h-[250px] p-10 flex-1 ">
          <div>
            <img
              className="absolute left-0 top-0 opacity-30 "
              src={BannerImg}
              alt=""
            />
          </div>
          <div>
            <p className="text-[rgba(255,255,255,1)] font-inter text-[24px] font-normal text-center ">
              Resolved
            </p>
            <h1 className="tracking-[-0.02em] text-[rgba(255,255,255,1)] font-inter text-[60px] font-semibold text-center">
              0
            </h1>
          </div>
          <div>
            <img
              className="absolute right-0 top-0 opacity-30 scale-x-[-1]"
              src={BannerImg}
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
