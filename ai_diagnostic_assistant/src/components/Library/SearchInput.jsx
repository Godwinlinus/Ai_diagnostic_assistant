import { MdOutlineYoutubeSearchedFor } from "react-icons/md";

const SearchInput = ({
    placeholder = "Search drugs, guidelines, or literature...",
    onChange,
    value,
    className = "",
}) => {
    return (
        <div className={`relative flex-1 max-w-2xl group ${className}`}>
            {/* <MdOutlineYoutubeSearchedFor /> */}

            <input
                type="text"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-full py-1.5 pl-12 pr-6  transition-all text-sm "
            />
        </div>
    );
};

export default SearchInput;
