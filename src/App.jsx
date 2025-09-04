import React, { useContext, useState } from "react";
import Navbar from "./components/Navbar";
import DashBoard from "./components/DashBoard";
import ListGroup from "./components/ListGroup";
import Modal from "./components/Modal";
import { FaPlus } from "react-icons/fa";
import { GrTransaction } from "react-icons/gr";
import Confirm from "./components/Confirm";
import TransContext, { TransProvider } from "./context/TransContext";

const App = () => {

  const {modalOpen}=useContext(TransContext)
  const {handleModal}=useContext(TransContext)
  return (
    <>
      <Navbar />
      <div
        className={modalOpen ? "p-12 blur duration-200" : "p-12 duration-200 "}
      >
        <DashBoard  />
        <ListGroup />
      </div>

      <Modal/>
      <Confirm 
        className={modalOpen ? "p-12 blur duration-200" : "p-12 duration-200 "}
      />
      <button
        onClick={handleModal}
        className="bg-emerald-600 text-white text-sm py-1.5 px-4 cursor-pointer rounded-full fixed bottom-10 left-5 font-bold hover:bg-emerald-500"
      >
        <h1> + Add New Transaction </h1>
      </button>
    </>
  );
};

export default App;
