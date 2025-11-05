import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <div className="bg-[rgba(0,0,0,1)]  px-20 pt-20 pb-[30px]">
      <div
        className=" flex justify-evenly gap-[100px]
"
      >
        <div className="flex-1">
          <h1 className="text-white font-inter text-[24px] font-bold mb-5">
            CS — Ticket System
          </h1>
          <p className="text-[rgba(161,161,170,1)] font-inter text-[16px] font-normal">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
        </div>
        <div className="flex-1">
          <h1 className="text-white font-inter text-[20px] font-medium  mb-4">
            Company
          </h1>
          <p className="mb-4">
            <a
              className="text-[rgba(161,161,170,1)] font-inter text-[16px] font-normal mb-4"
              href=""
            >
              About Us
            </a>
          </p>
          <p className="mb-4">
            <a
              className="text-[rgba(161,161,170,1)] font-inter text-[16px] font-normal mb-4"
              href=""
            >
              Our Mission
            </a>
          </p>
          <p className="mb-4">
            <a
              className="text-[rgba(161,161,170,1)] font-inter text-[16px] font-normal mb-4"
              href=""
            >
              Contact Saled
            </a>
          </p>
        </div>
        <div className="flex-1">
          <h1 className="text-white font-inter text-[20px] font-medium  mb-4">
            Services
          </h1>
          <p className="mb-4">
            <a
              className="text-[rgba(161,161,170,1)] font-inter text-[16px] font-normal mb-4"
              href=""
            >
              Products & Services
            </a>
          </p>
          <p className="mb-4">
            <a
              className="text-[rgba(161,161,170,1)] font-inter text-[16px] font-normal mb-4"
              href=""
            >
              Customer Stories
            </a>
          </p>
          <p className="mb-4">
            <a
              className="text-[rgba(161,161,170,1)] font-inter text-[16px] font-normal mb-4"
              href=""
            >
              Download Apps
            </a>
          </p>
        </div>
        <div className="flex-1">
          <h1 className="text-white font-inter text-[20px] font-medium  mb-4">
            Information
          </h1>
          <p className="mb-4">
            <a
              className="text-[rgba(161,161,170,1)] font-inter text-[16px] font-normal mb-4"
              href=""
            >
              Privacy Policy
            </a>
          </p>
          <p className="mb-4">
            <a
              className="text-[rgba(161,161,170,1)] font-inter text-[16px] font-normal mb-4"
              href=""
            >
              Terms & Conditions
            </a>
          </p>
          <p className="mb-4">
            <a
              className="text-[rgba(161,161,170,1)] font-inter text-[16px] font-normal mb-4"
              href=""
            >
              Join Us
            </a>
          </p>
        </div>
        <div className="flex-1">
          <h1 className="text-white font-inter text-[20px] font-medium  mb-4">
            Social Links
          </h1>
          <p className="mb-4">
            <a
              className="text-[rgba(161,161,170,1)] font-inter text-[16px] font-normal mb-4"
              href=""
            >
              @CS — Ticket System
            </a>
          </p>
          <p className="mb-4">
            <a
              className="text-[rgba(161,161,170,1)] font-inter text-[16px] font-normal mb-4"
              href=""
            >
              Social Links
            </a>
          </p>
          <p className="mb-4">
            <a
              className="text-[rgba(161,161,170,1)] font-inter text-[16px] font-normal mb-4"
              href=""
            >
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <FontAwesomeIcon
                  icon={faFacebook}
                  className="hover:text-blue-600"
                />
              </a>
              @CS — Ticket System
            </a>
          </p>
          <p className="mb-4">
            <a
              className="text-[rgba(161,161,170,1)] font-inter text-[16px] font-normal mb-4"
              href=""
            >
              support@cst.com
            </a>
          </p>
        </div>
      </div>
      <div className="mt-[100px] mb-[30px]">
        <p className="text-[rgba(250,250,250,1)] font-inter text-[16px] font-normal text-center">
          © 2025 CS — Ticket System. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
