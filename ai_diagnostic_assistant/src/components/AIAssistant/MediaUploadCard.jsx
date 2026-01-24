import { 
    MdAddAPhoto,
    MdOutlineFileUpload
 } from "react-icons/md";
const MediaUploadCard = () => (
  <div className="dashed-border relative group p-12 transition-all bg-surface-light dark:bg-surface-dark flex flex-col items-center justify-center text-center border border-border-light dark:border-border-dark rounded-xl">
    <div className="w-16 h-16 bg-slate-200 dark:bg-white/5 rounded-2xl flex items-center justify-center mb-6 text-slate-400 dark:text-primary transition-transform group-hover:scale-110">
      <MdAddAPhoto className="text-3xl" />
    </div>

    <h4 className="text-lg font-semibold mb-2">Upload Medical Media</h4>

    <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm mx-auto mb-8">
      Drop X-rays, dermoscopy, or clinical photos here for visual analysis by the MedGemma local engine.
    </p>

    <button className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-xl font-semibold transition-all flex items-center gap-2">
      <MdOutlineFileUpload className="text-sm" />
      Select Files
    </button>
  </div>
);

export default MediaUploadCard;
