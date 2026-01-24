import React from 'react'
import Nav from './Nav'
import Settings from './Settings'
import { MdWorkspacesFilled } from "react-icons/md";

const Aside = () => {
    const [isHovered, setIsHovered] = React.useState(false)

    return (
        <div 
            className={`hidden border-r border-slate-200 dark:border-white/5 lg:flex flex-col h-screen sticky top-0 transition-all duration-300 ease-in-out w-15`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Sidebar content goes here */}
            <div className='flex items-center space-x-3 justify-center h-16'>
                <MdWorkspacesFilled size={24} />
            </div>
            
            <Nav isHovered={isHovered} />
            <Settings isHovered={isHovered} />
        
        </div>
    )
}

export default Aside
