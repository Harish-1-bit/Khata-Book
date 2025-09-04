import React, { useContext } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import TransContext from "../context/TransContext";

const ListItem = ({trans}) => {
  const { remove, edittrans, handleConfirm,} = useContext(TransContext);

  return (
    <li className="relative border border-gray-300 p-4 rounded-lg shadow-md my-5">
      <p className="text-xs my-2 text-gray-400">Transaction id : {trans.id}</p>
      <h2 className="text-xl font-bold my-2">Transation : {trans.detail}</h2>
      <h1 className="text-3xl font-bold">{trans.amount}</h1>
      <div className="absolute top-4 right-4">
        <button
          onClick={() => {
            edittrans(trans);
          }}
          className="p-2.5 text-sm bg-yellow-500 text-white cursor-pointer rounded-md mx-1 hover:bg-yellow-600"
        >
          <FaEdit />
        </button>
        <button
          onClick={() => {
            handleConfirm(trans.id);
          }}
          className="p-2.5 text-sm bg-red-500 text-white cursor-pointer rounded-md mx-1 hover:bg-red-600"
        >
          <FaTrash />
        </button>
      </div>
    </li>
  );
};

export default ListItem;
