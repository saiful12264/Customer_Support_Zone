import { Suspense, use, useEffect, useState } from "react";
import "./App.css";
import Banner from "./Components/Banner/Banner";
import CustomerTickets from "./Components/CustomerTickets/CustomerTickets";
import Navbar from "./Components/Navbar/Navbar";
import Resolved from "./Components/Resolved/Resolved";
import Task from "./Components/Task/Task";
import { ToastContainer } from "react-toastify";
import Footer from "./Components/Footer/Footer";

const fetchUser = fetch("/Card.json").then((res) => res.json());

function App() {
  const [cardClick, setCardClick] = useState([]);
  const [completed, setCompleted] = useState([]);
  const cardPromise1 = use(fetchUser);
  const [cardPromise, setCardPromise] = useState(cardPromise1);
  
  

  return (
    <>
      <div>
        <Navbar></Navbar>
        <Banner cardClick={cardClick} resolvedCount = {completed.length}/>
        <div className="bg-gray-100 pb-20">
          <div className="max-w-[1440px] mx-auto lg:flex bg-gray-100  gap-8 ">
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
                 completed = {completed}
                 cardPromise = {cardPromise}
                 
                ></CustomerTickets>
              </div>
            </Suspense>
            <div className="lg:flex-1 border-2 border-red-400 h-full">
              <Task
                cardClick={cardClick}
                setCardClick={setCardClick}
                completed={completed}
                setCompleted={setCompleted}
                cardPromise={cardPromise}
                setCardPromise={setCardPromise}
                
              ></Task>
              <Resolved completed = {completed}></Resolved>
            </div>
          </div>
        </div>
        <Footer></Footer>
      </div>
      <ToastContainer />
    </>
  );
}

export default App;
