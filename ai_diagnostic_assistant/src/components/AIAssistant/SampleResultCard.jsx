import { 
    MdMenuBook,
    MdOutlineHistory
 } from "react-icons/md";

const SampleResultCard = () => (
  <div className="bg-surface-light dark:bg-white/[0.03] border border-border-light dark:border-border-dark rounded-2xl p-6 opacity-40 grayscale pointer-events-none">
    <div className="flex justify-between items-start mb-4">
      <div>
        <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-2 py-1 rounded">
          Sample Output
        </span>
        <h4 className="text-xl font-bold mt-2">Primary Diagnosis</h4>
      </div>

      <div className="text-right">
        <span className="text-2xl font-black text-primary">— %</span>
        <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">
          Confidence
        </p>
      </div>
    </div>

    <div className="h-2 w-full bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden mb-6">
      <div className="h-full bg-primary/20 w-0" />
    </div>

    <div className="flex gap-6 text-[11px] text-slate-500 font-medium">
      <span className="flex items-center gap-1.5">
         <MdMenuBook className="text-sm" /> 0 Citations
        0 Citations
      </span>
      <span className="flex items-center gap-1.5">
        <MdOutlineHistory className="text-sm" />
        Updated: —
      </span>
    </div>
  </div>
);

export default SampleResultCard;
