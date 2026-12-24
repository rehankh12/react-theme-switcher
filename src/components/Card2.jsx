import React from "react";
import headphone from "../assets/headphone.jpg";

function Card() {
  return (
    <div className="group w-full max-w-md overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all hover:-translate-y-3 ease-in-out duration-500 ">
      <div className="relative bg-slate-100 dark:bg-slate-800 p-5">
        <span className="absolute top-5 left-5 z-10 font-bold bg-blue-700 text-white rounded-2xl px-4 py-2 uppercase text-xs shadow-lg">
          Best Seller
        </span>
        <div className="overflow-hidden rounded-2xl">
          <img
            className="w-full h-64 object-cover
          transition-transform duration-700
          group-hover:scale-110"
            src={headphone}
            alt="product_image1"
          />
        </div>
      </div>
      <div className="bg-white dark:bg-slate-900 transition-colors duration-500 p-6">
        <p className="text-blue-600 dark:text-blue-400 font-bold text-xs tracking-widest uppercase mb-2">
          Sony Collection
        </p>
        <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 tracking-tight">
          Sony Wireless Headphone
        </h2>
        <p
          className="text-sm text-slate-500
      dark:text-slate-400 mb-4"
        >
          Wireless • Noise Cancellation • 30-Hours Battery Life
        </p>
        <div className="flex items-center gap-3 mb-4">
          <div className="text-yellow-400 text-xl tracking-wide"> ★★★★★</div>
          <span className="text-slate-500 dark:text-slate-400 text-sm">
            5.0 (120 Reviews)
          </span>
        </div>
        <p className="text-sm leading-7 mb-6  text-slate-600 dark:text-slate-400 ">
          Experience immersive sound quality with premium comfort and powerful
          wireless performance.
        </p>
        <div className="flex justify-between items-center border-t border-slate-200 dark:border-slate-800 pt-5">
          <div>
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              $199
            </span>
            <p className="text-xs font-semibold mt-1 text-green-600 dark:text-green-400">
              ● In Stock
            </p>
          </div>
          <button
            type="button"
            className="text-white font-bold bg-linear-to-r from-blue-600 to-indigo-600  hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-purple-500/20 transition-all duration-300 hover:scale-105 active:scale-95 px-6 py-3 rounded-xl"
          >
            Add to Cart +
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;
