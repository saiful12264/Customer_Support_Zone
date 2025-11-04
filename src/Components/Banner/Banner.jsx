import React from "react";
import BannerImg from "../../assets/vector1.png";

const Banner = ({ cardClick, resolvedCount }) => {
  return (
    <div className="bg-[rgba(245,245,245,1)] p-6 md:p-20">
      <div className="max-w-[1440px] mx-auto flex flex-row md:flex-col justify-between items-center w-full gap-6">
        {/* In-Progress Card */}
        <div className="relative rounded-lg bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] flex justify-evenly items-center h-[250px] p-10 flex-1">
          <img
            className="absolute left-0 top-0 opacity-30"
            src={BannerImg}
            alt=""
          />
          <div>
            <p className="text-white font-inter text-[24px] font-normal text-center">
              In-Progress
            </p>
            <h1 className="tracking-[-0.02em] text-white font-inter text-[60px] font-semibold text-center">
              {cardClick.length}
            </h1>
          </div>
          <img
            className="absolute right-0 top-0 opacity-30 scale-x-[-1]"
            src={BannerImg}
            alt=""
          />
        </div>

        {/* Resolved Card */}
        <div className="relative rounded-lg bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] flex justify-evenly items-center h-[250px] p-10 flex-1">
          <img
            className="absolute left-0 top-0 opacity-30"
            src={BannerImg}
            alt=""
          />
          <div>
            <p className="text-white font-inter text-[24px] font-normal text-center">
              Resolved
            </p>
            <h1 className="tracking-[-0.02em] text-white font-inter text-[60px] font-semibold text-center">
              {resolvedCount}
            </h1>
          </div>
          <img
            className="absolute right-0 top-0 opacity-30 scale-x-[-1]"
            src={BannerImg}
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;
