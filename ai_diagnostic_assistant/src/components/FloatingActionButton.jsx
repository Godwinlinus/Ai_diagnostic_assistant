import React from "react";
import { useNavigate } from "react-router-dom";
import { BsSendFill } from "react-icons/bs";

const FloatingActionButton = ({
  to, // route to navigate to
  icon: Icon = BsSendFill,
  label = "Add",
  className = "",
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/ai-assistant"); // navigate if "to" prop is provided
  };

  return (
    <div className="fixed bottom-14 right-8 md:block z-50">
      <button
        onClick={handleClick}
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
