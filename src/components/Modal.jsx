import React, { useState, useEffect, useContext } from "react";
import TransContext from "../context/TransContext";

const Modal = () => {


  const {edit} =useContext(TransContext)
  const {modalOpen} =useContext(TransContext)
  const {handleModal} =useContext(TransContext)
  const {update} =useContext(TransContext)
  const [detail, setDetail] = useState("");
  const [amount, setAmount] = useState();
  const {add}=useContext(TransContext)
  const {trans}=useContext(TransContext)

  const handle = (event) => {
    event.preventDefault();
    if (edit.isedit === false) {
      add({ id: crypto.randomUUID(), detail, amount: parseInt(amount) });
    } else {
      update({ id: edit.trans.id, amount: parseInt(amount), detail });
    }

    setAmount("");
    setDetail("");
    handleModal();
  };
  useEffect(() => {
    setDetail(edit.trans.detail);
    setAmount(edit.trans.amount);
  }, [edit]);
  return (
    <div
      className={
        modalOpen
          ? "absolute flex p-6 items-center justify-center mt-12 my-6 w-full top-0 z-30 min-h-screen"
          : "hidden"
      }
    >
      <div className="bg-white p-4 rounded-md border border-gray-200 shadow-2xl">
        <form>
          <input
            value={detail || ""}
            onChange={(event) => {
              setDetail(event.target.value);
            }}
            type="text"
            className="w-full border border-gray-400 my-2 p-2 rounded-lg"
            placeholder="Enter Transaction Details"
          />
          <input
            value={amount || ""}
            onChange={(event) => {
              setAmount(event.target.value);
            }}
            type="number"
            className="w-full border border-gray-400 my-2 p-2 rounded-lg"
            placeholder="Enter Amount"
          />
          <button
            onClick={handle}
            className="bg-emerald-500 py-2 w-full rounded-lg text-white font-bold hover:bg-emerald-600 cursor-pointer"
          >
            Save Transaction
          </button>
        </form>
        <button
          onClick={handleModal}
          className="mt-4 bg-red-500 py-2 w-full rounded-lg text-white font-bold hover:bg-red-600 cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default Modal;
