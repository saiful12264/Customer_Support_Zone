import { Suspense, useEffect, useState } from "react";
import "./App.css";
import Banner from "./Components/Banner/Banner";
import CustomerTickets from "./Components/CustomerTickets/CustomerTickets";
import Navbar from "./Components/Navbar/Navbar";
import Resolved from "./Components/Resolved/Resolved";
import Task from "./Components/Task/Task";
import { ToastContainer } from "react-toastify";

const fetchUser = fetch("/Card.json").then((res) => res.json());

function App() {
  const [cardClick, setCardClick] = useState([]);
  const [completed, setCompleted] = useState([]);

  return (
    <>
      <div>
        <Navbar></Navbar>
        <Banner cardClick={cardClick}></Banner>
        <div className="bg-gray-100">
          <div className="max-w-[1440px] mx-auto lg:flex bg-gray-100  gap-8">
            <Suspense
              fallback={
                <span className="loading loading-spinner loading-xl"></span>
              }
            >
              <div className="lg:flex-2 border-2 border-red-400 h-full">
                <CustomerTickets
                  fetchUser={fetchUser}
                  cardClick={cardClick}
                  setCardClick={setCardClick}
                ></CustomerTickets>
              </div>
            </Suspense>
            <div className="lg:flex-1 border-2 border-red-400 h-full">
              <Task
                cardClick={cardClick}
                setCardClick={setCardClick}
                completed={completed}
                setCompleted={setCompleted}
              ></Task>
              <Resolved></Resolved>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
}

export default App;
