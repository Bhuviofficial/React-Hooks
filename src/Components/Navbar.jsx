import React from "react";

const Navbar = ({ cartCount, onCartClick }) => {
  return (
    <nav className="bg-slate-800 text-white flex justify-between items-center px-6 py-4">
      <h1 className="text-xl font-bold">🛒 FakeStore</h1>
      <button
        onClick={onCartClick}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md relative"
      >
        Cart ({cartCount})
      </button>
    </nav>
  );
};

export default Navbar;
