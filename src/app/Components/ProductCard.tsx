"use client";

import Image from "next/image";
import { useState } from "react";

export interface ProductType {
  _id: string;
  name: string;
  description?: string;
  img: string;
}

export default function ProductCard({ item }: { item: ProductType }) {
  const [showFull, setShowFull] = useState(false);

  const preview = item.description
    ? item.description.split(".").filter(Boolean).slice(0, 3).join(".") + "."
    : "";

  return (
    <>
      {/* PRODUCT CARD */}
      <div
        className="bg-black/30 backdrop-blur-md border border-orange-500/30 
                   rounded-2xl shadow-lg p-5 text-center hover:scale-105 
                   transition-all duration-300 cursor-pointer"
        onClick={() => setShowFull(true)}
      >
        <div className="aspect-square w-full mb-4 overflow-hidden rounded-xl relative">
          <Image
            src={item.img}
            alt={item.name}
            fill
            className="object-cover hover:scale-110 duration-500"
          />
        </div>

        <h4 className="text-2xl font-semibold text-orange-400 mb-2 font-serif">
          {item.name}
        </h4>

{item.description && (
  <p className="text-gray-200 text-sm mb-5 leading-relaxed">
    {item.description.length > 100
      ? item.description.slice(0, 100) + "..."
      : item.description}
  </p>
)}

      </div>

      {/* MODAL */}
      {showFull && (
        <div
          className="  fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center 
                     justify-center p-4 z-50 animate-fadeIn"
          onClick={() => setShowFull(false)}
        >
          <div
            className=" relative bg-gradient-to-b from-slate-900 via-red-900 to-amber-600 
                       border border-orange-500/30 shadow-xl rounded-2xl p-6 max-w-lg w-full 
                       text-white animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setShowFull(false)}
              className="absolute top-2 right-3 text-orange-400 text-2xl font-bold hover:text-orange-300"
            >
              ✕
            </button>

            {/* IMAGE */}
            <div className="
            w-full 
            h-64 
            sm:h-72 
            md:h-80 
            lg:h-96 
            relative mb-5 
            rounded-xl overflow-hidden
             ">
              <Image
                src={item.img}
                alt={item.name}
                fill
                className="object-cover"
              />
            </div>

            {/* TITLE */}
            <h4 className="text-3xl font-bold mb-4 text-center font-serif tracking-wide">
              {item.name}
            </h4>

            {/* FULL DESCRIPTION */}
            <p className="text-gray-200 font-sans leading-relaxed text-lg">
              {item.description}
            </p>
            {/* CONTACT BUTTON */}
            <div className="flex justify-center mt-6">
            <a
            href={`mailto:info@backabbq.com?subject=Product Inquiry: ${encodeURIComponent(
            item.name)}`}
            className="text-white bg-orange-500 hover:bg-orange-600 font-semibold 
                    rounded-lg px-6 py-2 transition-all duration-300 shadow-md">
            Contact for Order
            </a>
            </div>
          </div>
          
        </div>
        
      )}
    </>
  );
}
