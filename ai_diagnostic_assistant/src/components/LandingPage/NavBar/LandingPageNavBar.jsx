import React from 'react'
import Logo from '../../Logo'
import ThemeToggle from '../../../utils/ThemeToggle'

const LandingPageNavBar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 glass-panel bg-bg-light dark:bg-bg-dark border-b border-slate-200 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo + Brand */}
        <Logo />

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
          <ThemeToggle />
        </div>
        

      </div>
    </nav>
  )
}

export default LandingPageNavBar
