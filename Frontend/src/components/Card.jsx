import React from "react";

function Card({heading,p1,text,b1,b2,onBookNow}) {
  return (
    <>
      <div className="w-[380px] min-h-[320px] rounded-2xl border border-white/20 bg-white/10 backdrop-blur-lg shadow-xl p-6 text-white">
        <div className="flex flex-col h-full space-y-4">
          <div>
            <h4 className="text-3xl font-bold tracking-wide">
              {heading}
            </h4>
            <p className="text-lg text-white/90">{p1}</p>
          </div>

          <div className="text-yellow-300 text-xl">⭐⭐⭐⭐⭐</div>

          <p className="text-sm leading-6 text-white/90">
            {text}
          </p>

          <div className="mt-auto flex gap-3">
            <button className="flex-1 bg-green-600 hover:bg-green-700 transition-all duration-300 py-3 rounded-xl font-semibold"
              onClick={onBookNow}>
              {b1}
            </button>

            <button className="flex-1 bg-white/20 hover:bg-white/30 border border-white/20 transition-all duration-300 py-3 rounded-xl font-semibold">
              {b2}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Card;
