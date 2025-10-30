import "./App.css";
import Banner from "./Components/Banner/Banner";
import CustomerTickets from "./Components/CustomerTickets/CustomerTickets";
import Navbar from "./Components/Navbar/Navbar";
import Resolved from "./Components/Resolved/Resolved";
import Task from "./Components/Task/Task";

const fetchUser = fetch("/Card.json").then(res => res.json());

function App() {
  return (
    <>
      <div>
        <Navbar></Navbar>
        <Banner></Banner>
        <div className="bg-gray-100">
          <div className="max-w-[1440px] mx-auto flex bg-gray-100  gap-8">
            <div className="sm:flex-1 lg:flex-2 border-2 border-red-400 h-full">
              <CustomerTickets fetchUser={fetchUser}></CustomerTickets>
            </div>
            <div className="lg:flex-1 border-2 border-red-400 h-full">
              <Task></Task>
              <Resolved></Resolved>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
