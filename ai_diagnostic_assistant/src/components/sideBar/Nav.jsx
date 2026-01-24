import {
    MdSpaceDashboard,
    MdSmartToy,
    MdLibraryBooks,
    MdOutlinePeopleAlt,
} from "react-icons/md";

const navItems = [
    { label: "Workspace", icon: MdSpaceDashboard, active: true },
    { label: "AI Assistant", icon: MdSmartToy },
    { label: "Library", icon: MdLibraryBooks },
    { label: "Patients", icon: MdOutlinePeopleAlt },
];

const Nav = ({ isHovered }) => {
    return (
        <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map(({ label, icon: Icon, active }) => (
            <a
                key={label}
                href="#"
                className={`flex items-center gap-1 px-4 py-3 rounded-xl transition-all ease-in-out duration-300 justify-center
                    ${
                    active
                        ? "bg-surface-dark text-primary border-primary"
                        : "text-textSecondary hover:bg-surface"
                    }`}
                title={label}
            >
                <Icon className="text-xl flex-shrink-0" />
            </a>
        ))}
        </nav>
    );
};

export default Nav;
