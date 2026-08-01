import React, { useState, useRef, useEffect } from 'react';
import { Mail, KeyRound, ArrowRight, CheckCircle2, RefreshCw, AlertCircle } from 'lucide-react';
import { useSeller } from '../hook/useSeller';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function EmailVerification() {

    const { handleVerifyEmail, handleVerifyOtp } = useSeller()
    const { isLoading } = useSelector((state) => state.seller)

    const navigate = useNavigate();

    // Step 1: 'email' | Step 2: 'otp'
    const [step, setStep] = useState('email');
    const [email, setEmail] = useState('');

    // 6-digit OTP array
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const inputRefs = useRef([]);

    // // UI state
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    // Resend OTP countdown timer
    const [timer, setTimer] = useState(0);

    useEffect(() => {
        let interval = null;
        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [timer]);

    // Handle Request OTP
    const handleSendOtp = async (e) => {
        e.preventDefault();
        if (!email || !/\S+@\S+\.\S+/.test(email)) {
            setErrorMessage('Please enter a valid email address.');
            return;
        }

        const verified = await handleVerifyEmail(email)
        if (verified) { setStep('otp') }
    };

    // Handle individual OTP input changes
    const handleOtpChange = (index, value) => {
        if (!/^\d*$/.test(value)) return; // Only allow digits

        const newOtp = [...otp];
        newOtp[index] = value.slice(-1); // Take only last typed digit
        setOtp(newOtp);

        // Auto-focus next input box
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    // Handle keyboard navigation for OTP inputs
    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    // Handle Paste for 6-digit OTP
    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').trim();
        if (/^\d{6}$/.test(pastedData)) {
            const digits = pastedData.split('');
            setOtp(digits);
            inputRefs.current[5]?.focus();
        }
    };

    // Handle Verify OTP & Navigate to Dashboard
    const handleVerifyOtpSubmit = async (e) => {
        e.preventDefault();
        const fullOtp = otp.join('');

        if (fullOtp.length < 6) {
            setErrorMessage('Please enter the complete 6-digit OTP.');
            return;
        }
        const res = await handleVerifyOtp(fullOtp);

        if (res) {
            navigate('/seller-register');
        }
    };

    // Handle Resend OTP
    const handleResendOtp = async () => {
        if (timer > 0) return;

        setErrorMessage('');
        setSuccessMessage('');

    };

    return (
        <div className="min-h-screen bg-gray-300 text-slate-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-slate-800 border border-slate-700/60 rounded-2xl p-8 shadow-2xl backdrop-blur-sm">

                {/* Header / Brand */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 mb-4 border border-indigo-500/20">
                        {step === 'email' ? <Mail className="w-6 h-6" /> : <KeyRound className="w-6 h-6" />}
                    </div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">
                        {step === 'email' ? 'Verify Your Email' : 'Enter Verification Code'}
                    </h1>
                    <p className="text-slate-400 text-sm mt-2">
                        {step === 'email'
                            ? 'Enter your email address to receive a one-time verification code.'
                            : `We sent a 6-digit code to ${email}`}
                    </p>
                </div>

                {/* Alert Messages */}
                {errorMessage && (
                    <div className="mb-6 p-3.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMessage}</span>
                    </div>
                )}

                {successMessage && (
                    <div className="mb-6 p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>{successMessage}</span>
                    </div>
                )}

                {/* STEP 1: Email Form */}
                {step === 'email' && (
                    <form onSubmit={handleSendOtp} className="space-y-5">
                        <div>
                            <label htmlFor="email" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@company.com"
                                    required
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 px-4 rounded-xl shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <RefreshCw className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    Send Verification Code <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>
                )}

                {/* STEP 2: OTP Verification Form */}
                {step === 'otp' && (
                    <form onSubmit={handleVerifyOtpSubmit} className="space-y-6">
                        <div>
                            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3 text-center">
                                6-Digit Security Code
                            </label>
                            <div className="flex justify-between gap-2" onPaste={handlePaste}>
                                {otp.map((digit, index) => (
                                    <input
                                        key={index}
                                        ref={(el) => (inputRefs.current[index] = el)}
                                        type="text"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) => handleOtpChange(index, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                        className="w-12 h-14 bg-slate-900 border border-slate-700 rounded-xl text-center text-xl font-bold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                    />
                                ))}
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading || otp.join('').length < 6}
                            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 px-4 rounded-xl shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"

                        >
                            {isLoading ? (
                                <RefreshCw className="w-5 h-5 animate-spin" />
                            ) : (
                                'Verify & Proceed'
                            )}
                        </button>

                        {/* Resend Code & Back Controls */}
                        <div className="flex items-center justify-between pt-2 text-xs">
                            <button
                                type="button"
                                onClick={() => {
                                    setStep('email');
                                    setOtp(['', '', '', '', '', '']);
                                    setErrorMessage('');
                                    setSuccessMessage('');
                                }}
                                className="text-slate-400 hover:text-white transition-colors"
                            >
                                ← Change Email
                            </button>

                            <button
                                type="button"
                                onClick={handleResendOtp}
                                disabled={timer > 0 || isLoading}
                                className="text-indigo-400 hover:text-indigo-300 disabled:text-slate-600 font-medium transition-colors"
                            >
                                {timer > 0 ? `Resend Code in ${timer}s` : 'Resend Code'}
                            </button>
                        </div>
                    </form>
                )}

            </div>
        </div>
    );
}