import React from "react";
import { MdNotifications } from "react-icons/md";

const NotificationButton = ({ hasUnread }) => {
  return (
    <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface text-textSecondary relative">
      <MdNotifications className="text-xl" />
      {hasUnread && (
        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-surface" />
      )}
    </button>
  );
};

export default NotificationButton;
