import React from "react";

const Navbar = () => {
  return (
    <div className="font-inter border-b border-t-white border-b-[rgba(233,233,233,1)] py-4 md:px-20">
      <div className="navbar bg-[rgba(255,255,255,1)] ">
        <div className="flex-1">
          <a className="btn btn-ghost text-2xl font-bold text-[19,11,45,1] ">
            CS — Ticket System
          </a>
        </div>

        <div className="flex-none End-side">
          <div className="mobile lg:hidden">
            <div className="dropdown dropdown-end">
              {/* Mobile Menu Button */}
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </div>

              {/* Dropdown Menu */}
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-white rounded-xl z-1 mt-3 w-52 p-2 shadow-md right-0"
              >
                <li>
                  <a className="text-[rgba(0,0,0,.9)] font-inter text-[16px] font-normal">
                    Home
                  </a>
                </li>
                <li>
                  <a className="text-[rgba(0,0,0,.9)] font-inter text-[16px] font-normal">
                    FAQ
                  </a>
                </li>
                <li>
                  <a className="text-[rgba(0,0,0,.9)] font-inter text-[16px] font-normal">
                    Changelog
                  </a>
                </li>
                <li>
                  <a className="text-[rgba(0,0,0,.9)] font-inter text-[16px] font-normal">
                    Blog
                  </a>
                </li>
                <li>
                  <a className="text-[rgba(0,0,0,.9)] font-inter text-[16px] font-normal">
                    Download
                  </a>
                </li>
                <li>
                  <a className="text-[rgba(0,0,0,.9)] font-inter text-[16px] font-normal">
                    Contact
                  </a>
                </li>
                <li>
                  <button className="btn w-full rounded-sm bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] text-white text-[16px] font-semibold mt-2">
                    + New Ticket
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="desktop sm:hidden lg:block ">
            <div className="flex items-center gap-8">
              <a
                className="text-[rgba(0,0,0,.9)] font-inter text-[16px] font-normal "
                href=""
              >
                Home
              </a>
              <a
                className="text-[rgba(0,0,0,.9)] font-inter text-[16px] font-normal "
                href=""
              >
                FAQ
              </a>
              <a
                className="text-[rgba(0,0,0,.9)] font-inter text-[16px] font-normal "
                href=""
              >
                Changelog
              </a>
              <a
                className="text-[rgba(0,0,0,.9)] font-inter text-[16px] font-normal "
                href=""
              >
                Blog
              </a>
              <a
                className="text-[rgba(0,0,0,.9)] font-inter text-[16px] font-normal "
                href=""
              >
                Download
              </a>
              <a
                className="text-[rgba(0,0,0,.9)] font-inter text-[16px] font-normal "
                href=""
              >
                Contact
              </a>
              <button className="btn rounded-sm bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] px-4 py-4 text-white text-[16px] font-semibold  ">
                + New Ticket
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
