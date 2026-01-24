import React from "react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import NotificationButton from "./NotificationButton";
import UserProfile from "./UserProfile";

const Header = () => {
  return (
    <header className="h-12 px-8 border-b border-slate-200 dark:border-white/5 bg-surface/50 backdrop-blur-md flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <StatusBadge label="Offline Mode Active" />
      </div>

      <div className="flex items-center gap-2">
        <NotificationButton hasUnread />
        <div className="h-8 w-px bg-border" />

        {/* Wrap UserProfile with Link */}
        <Link to="/profile">
          <UserProfile
            name="Dr. Sarah Williams"
            role="Chief Resident"
            avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuAmXPq_V2u3VHBO4fR49_mkevpYserFQ4pmzkRiNqTh2sXu8idv4LBSBBhDvCrFXLmX-gDtqCm96dQYRSDgSBe62twbzLzQFSlD2rP01jdtAolJVfk9WeCOfPD9wykXl0LpWqurq7FSGo3udIKWMMpLjTAptuQKtmTpKFI9XCjDHHI7MwbWfOVlht_VPjzD2oooVBNiw6cXK1d0u3sutU4AmrzJwXuNM3xmgd2kYLLxO3VtGoT6YsnqHjI5Ys6ljF-kqchmaCELPfw"
          />
        </Link>
      </div>
    </header>
  );
};

export default Header;
