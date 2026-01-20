import React from 'react'

const SignInForm = () => {
    return (
        <form className="space-y-6">
            <div>
                <label
                    htmlFor="email"
                    className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2"
                >
                    Institutional Email
                </label>
                <input
                    id="email"
                    type="email"
                    placeholder="name@institution.edu"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                />
            </div>

            <div>
                <div className="flex justify-between items-center mb-2">
                <label
                    htmlFor="password"
                    className="block text-xs font-bold text-slate-400 uppercase tracking-widest"
                >
                    Password
                </label>
                <a
                    href="#"
                    className="text-[10px] font-bold text-primary hover:underline uppercase tracking-wider"
                >
                    Forgot Password?
                </a>
                </div>
                <input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                />
            </div>

            <div className="flex items-center space-x-3">
                <input
                    id="remember"
                    type="checkbox"
                    className="w-4 h-4 rounded bg-white/5 border-white/10 text-primary focus:ring-primary"
                />
                <label htmlFor="remember" className="text-sm text-slate-400">
                Remember session for 12 hours
                </label>
            </div>

            <button
                type="submit"
                className="w-full bg-primary hover:bg-teal-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center space-x-2 group"
            >
                <span>Enter Workspace</span>
                <span className="material-icons-round text-lg group-hover:translate-x-1 transition-transform">
                arrow_forward
                </span>
            </button>
            </form>
    )
}

export default SignInForm
