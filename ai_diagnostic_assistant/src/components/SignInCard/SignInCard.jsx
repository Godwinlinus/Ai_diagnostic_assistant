import React from 'react'
import SignInForm from './SignInForm.jsx'
import SupportedAuth from './SupportedAuth.jsx'

const SignInCard = () => {
    return (
        <div>
            <div className="relative">
                <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-30"></div>

                <div className="relative p-8 lg:p-10 rounded-3xl glass-panel shadow-2xl">
                    <div className="mb-8">
                        <h2 className="text-2xl font-display font-bold mb-2">
                            Institutional Sign In
                        </h2>
                        <p className="text-sm text-slate-500">
                            Access your workspace with your clinical credentials.
                        </p>
                    </div>

                    <SignInForm />
                    <SupportedAuth />
                </div>
            </div>
        </div>
    )
}

export default SignInCard
