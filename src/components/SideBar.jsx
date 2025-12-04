import { X } from "lucide-react";
import React, { useEffect, useState } from "react";

const SideBar = () => {
  const [open, setOpen] = useState(false);

  // Handle outside click
  useEffect(() => {
    const handleClickOutside = () => {
      setOpen(false);
    };

    if (open) {
      document.addEventListener("click", handleClickOutside);
    }

    // Cleanup when component unmounts OR when open becomes false
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [open]);

  const handleShow = (e) => {
    e.stopPropagation();
    setOpen(true);
  };

  const handleHide = (e) => {
    e.stopPropagation();
    setOpen(false);
  };

  return (
    <div>
      <button
        onClick={handleShow}
        type="button"
        className="text-white bg-brand border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none cursor-pointer"
      >
        Click me
      </button>

      {open && (
        <div
          id="sidebar"
          className="h-screen w-52 bg-emerald-500 fixed top-0 left-0"
          onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
        >
          <button onClick={handleHide} type="button">
            <X className="pointer-events-none" />
          </button>
        </div>
      )}
    </div>
  );
};

export default SideBar;
