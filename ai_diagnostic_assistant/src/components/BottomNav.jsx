import React from "react";
import {
  MdSpaceDashboard,
  MdSmartToy,
  MdLibraryBooks,
  MdSettings,
} from "react-icons/md";

const navItems = [
  { id: "dasgboard", label: "Dashboard", icon: MdSpaceDashboard },
  { id: "ai", label: "AI Assistant", icon: MdSmartToy },
  { id: "library", label: "Library", icon: MdLibraryBooks },
  { id: "settings", label: "Settings", icon: MdSettings },
];

export default function BottomNav({ active = "ai", onChange }) {
  return (
    <nav
      role="navigation"
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50
                 hidden lg:flex items-center gap-1 p-1.5
                 bg-surface-light/90 dark:bg-surface-dark/90
                 border border-border-light dark:border-border-dark
                 rounded-2xl backdrop-blur-xl"
    >
      {navItems.map((item) => {
        const isActive = item.id === active;
        const Icon = item.icon;

        return (
          <button
            key={item.id}
            aria-label={item.label}
            onClick={() => onChange?.(item.id)}
            className={`
              flex flex-col items-center gap-1 px-5 py-2 rounded-xl
              text-[10px] font-bold uppercase tracking-normal
              transition-all duration-200
              focuse-none
              ${
                isActive
                  ? "text-primary border border-primary/10"
                  : "hover:-translate-y-0.5"
              }
            `}
          >
            <Icon className="text-sm" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
