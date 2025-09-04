import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-indigo-600 py-2.5 px-12 flex gap-3">
        <img height={30} width={30} src="https://icons.veryicon.com/png/o/business/colorful-office-icons/book-52.png"/>
      <h1 className="text-xl font-bold text-white">Expense Tracker</h1>
    </nav>
  );
};

export default Navbar;
