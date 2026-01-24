import React from "react";
import { MdSettings, MdVerifiedUser } from "react-icons/md";

const Settings = ({ isHovered }) => {
    return (
        <div className="p-4 border-t border-border border-slate-200 dark:border-white/5 space-y-2">
            <a
                className="flex gap-3 px-4 py-3 items-center rounded-xl text-textSecondary hover:bg-surface transition-all justify-center"
                    href="#"
                    title="Settings"
            >
                <MdSettings className="text-xl flex-shrink-0" />
            </a>

            <div className="flex items-center justify-center p-4 bg-surface rounded-2xl border border-border border-slate-200 dark:border-white/5 bg-bg-light dark:bg-bg-dark">
                <div className="gap-2 mb-2">
                    <MdVerifiedUser className="text-sm text-primary" />          
                </div>
            </div>
        </div>
    );
};

export default Settings;
