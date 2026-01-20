import React from 'react'

const LandingPageNavBar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 glass-panel bg-bg-light dark:bg-bg-dark border-b border-slate-200 dark:border-white/5">
       <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo + Brand */}
        <div className="flex items-center space-x-3">
          <div className="flex flex-col leading-tight">
            <span className="font-display font-bold text-lg tracking-tight">
              Clinical
            </span>
            <span className="text-[10px] font-bold text-primary tracking-widest uppercase">
              Workspace
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-10 text-sm font-medium text-slate-600 dark:text-slate-400">
          <a href="#" className="hover:text-primary transition-colors">
            Features
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Security
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Research
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Compliance
          </a>
        </div>

        {/* CTA */}
        <div className="flex items-center space-x-4">
          <button className="px-5 py-2.5 rounded-full text-sm font-semibold border border-primary/10 dark:hover:bg-white/5 transition-all">
            Request Access
          </button>
        </div>

      </div>
    </nav>
  )
}

export default LandingPageNavBar
