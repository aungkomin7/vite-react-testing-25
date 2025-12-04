import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleIncrease = () => {
    setCount((prev) => prev + 1); // ✅ safer update
  };

  const handleDecrease = () => {
    setCount((prev) => (prev > 0 ? prev - 1 : 0)); // ✅ clean condition
  };

  return (
    <div className="flex items-center gap-2 p-5">
      <button
        onClick={handleDecrease}
        type="button"
        className="text-white bg-success box-border border border-transparent hover:bg-success-strong focus:ring-4 focus:ring-success-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
      >
        Decrease
      </button>

      <h1 className="text-3xl font-semibold">{count}</h1>

      <button
        onClick={handleIncrease}
        type="button"
        className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
      >
        Increase
      </button>
    </div>
  );
};

export default Counter;
