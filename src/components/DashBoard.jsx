import React, { useContext } from "react";
import TransContext from "../context/TransContext";

const DashBoard = () => {


  const { trans } = useContext(TransContext);
  const Income = trans.filter((tran) => tran.amount > 0).reduce((a, c) => a + c.amount, 0);
  const expance = trans.filter((tran) => tran.amount < 0).reduce((a, c) => a + c.amount*-1, 0);
  const balance = trans.reduce((a, c) => a + c.amount, 0);
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      <div className="bg-emerald-600 p-4 rounded-lg">
        <h2 className="font-semibold text-xl text-white my-2">
          Total Income :{" "}
        </h2>
        <h1 className="text-4xl font-extrabold text-white">₹{Income}</h1>
      </div>
      <div className="bg-red-500 p-4 rounded-lg">
        <h2 className="font-semibold text-xl text-white my-2">
          Total Expance :{" "}
        </h2>
        <h1 className="text-4xl font-extrabold text-white">₹{expance}</h1>
      </div>
      <div className="bg-yellow-500 p-4 rounded-lg">
        <h2 className="font-semibold text-xl text-white my-2">
          Total Income :{" "}
        </h2>
        <h1 className="text-4xl font-extrabold text-white">₹{balance}</h1>
      </div>
    </div>
  );
};

export default DashBoard;
