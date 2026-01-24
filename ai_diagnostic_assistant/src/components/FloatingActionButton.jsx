import React from "react";
import { BsSendFill } from "react-icons/bs";

const FloatingActionButton = ({
  onClick,
  icon: Icon = BsSendFill,
  label = "Add",
  className = "",
}) => {
  return (
    <div className="fixed bottom-14 right-8 md:block z-50">
      <button
        onClick={onClick}
        aria-label={label}
        className={`w-14 h-14 bg-primary text-white rounded-full
          flex items-center justify-center
          hover:scale-110 active:scale-95 transition-all
          ${className}`}
      >
        <Icon className="text-3xl" />
      </button>
    </div>
  );
};

export default FloatingActionButton;
