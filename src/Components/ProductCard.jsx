import React from "react";

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 object-contain mb-4 mx-auto"
      />
      <h3 className="text-sm font-semibold mb-2">{product.title}</h3>
      <p className="text-lg font-bold mb-3">₹{product.price}</p>
      <button
        onClick={() => onAddToCart(product)}
        className="bg-slate-800 text-white py-2 rounded-md hover:bg-slate-700 transition"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
