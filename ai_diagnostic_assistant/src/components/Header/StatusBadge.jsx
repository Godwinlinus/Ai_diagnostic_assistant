import React from "react";

const StatusBadge = ({ label }) => {
    return (
        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[8px] font-bold text-emerald-600 uppercase tracking-wide">
                {label}
            </span>
        </div>
    );
};

export default StatusBadge;
