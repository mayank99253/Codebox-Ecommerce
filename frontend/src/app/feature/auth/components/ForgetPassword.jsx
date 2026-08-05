import React, { useState } from 'react';
import { KeyRound, Mail, Lock, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAuth } from '../hook/useAuth.js';
import ForgetPasswordLoader from '../../../components/loaders/ForgetPasswordLoader.jsx';
import toast from 'react-hot-toast';

const ForgetPassword = () => {
    const { resetPassLoading , headersToken} = useSelector((s) => s.auth);
    const { handleResetPassword, handleVerifyOtp, handleVerifyEmail } = useAuth();

    const [step, setStep] = useState(1);

    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const navigate = useNavigate();

    // Step 1: Send OTP
    const handleSendOtp = async (e) => {
        e.preventDefault();
        const result = await handleVerifyEmail(email);
        // handleVerifyEmail swallows its own errors and returns undefined on failure,
        // so we only move forward when we actually got data back.
        if (result) {
            setStep(2);
        }
    };

    // Step 2: OTP input & Verification
    const handleOtpChange = (element, index) => {
        if (isNaN(element.value)) return false;

        const newOtp = [...otp];
        newOtp[index] = element.value;
        setOtp(newOtp);

        if (element.value !== '' && element.nextSibling) {
            element.nextSibling.focus();
        }
    };

    const handleVerificationOtp = async (e) => {
        e.preventDefault();
        const fullOtp = otp.join('');
        const result = await handleVerifyOtp(fullOtp , headersToken);
        if (result) {
            setStep(3);
        }
    };

    // Step 3: Change Password
    const handleForgetPassword = async (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            
            return toast.error("Password Does Not Matches")
        }
        const result = await handleResetPassword(newPassword, confirmPassword, headersToken);
        if (result) {
            setStep(4);
        }
    };

    return (
        <div className="min-h-screen bg-[#0C0906] text-zinc-300 font-sans flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-[#14100b] border border-amber-950/30 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-40 h-20 bg-amber-500/10 blur-2xl rounded-full pointer-events-none" />

                {resetPassLoading ? (
                    <div className="py-12 flex justify-center items-center">
                        <ForgetPasswordLoader />
                    </div>
                ) : (
                    <>
                        {step === 1 && (
                            <div>
                                <div className="flex flex-col items-center text-center mb-6">
                                    <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
                                        <Mail className="w-6 h-6 text-amber-500" />
                                    </div>
                                    <h2 className="text-2xl font-semibold text-white tracking-tight">Reset Password</h2>
                                    <p className="text-xs text-zinc-500 mt-1">
                                        Enter your email address to receive a 6-digit verification code.
                                    </p>
                                </div>

                                <form onSubmit={handleSendOtp} className="space-y-5">
                                    <div>
                                        <label className="block text-xs font-medium text-zinc-400 mb-2">Email Address</label>
                                        <div className="relative">
                                            <input
                                                type="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="name@example.com"
                                                className="w-full bg-[#1a150e]/80 border border-zinc-800 text-white text-sm rounded-xl px-4 py-3 pl-11 focus:outline-none focus:border-amber-500/60 transition-colors placeholder:text-zinc-600"
                                            />
                                            <Mail className="w-5 h-5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={resetPassLoading}
                                        className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium text-sm py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-amber-600/10 disabled:opacity-50"
                                    >
                                        <span>Send OTP</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </form>
                            </div>
                        )}

                        {step === 2 && (
                            <div>
                                <div className="flex flex-col items-center text-center mb-6">
                                    <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
                                        <ShieldCheck className="w-6 h-6 text-amber-500" />
                                    </div>
                                    <h2 className="text-2xl font-semibold text-white tracking-tight">Verify Code</h2>
                                    <p className="text-xs text-zinc-500 mt-1">
                                        Enter the 6-digit verification code sent to <span className="text-amber-400">{email}</span>
                                    </p>
                                </div>

                                <form onSubmit={handleVerificationOtp} className="space-y-6">
                                    <div className="flex justify-between gap-2">
                                        {otp.map((data, index) => (
                                            <input
                                                key={index}
                                                type="text"
                                                maxLength="1"
                                                value={data}
                                                onChange={(e) => handleOtpChange(e.target, index)}
                                                onFocus={(e) => e.target.select()}
                                                className="w-12 h-12 text-center text-lg font-bold bg-[#1a150e]/80 border border-zinc-800 text-white rounded-xl focus:outline-none focus:border-amber-500 transition-colors"
                                            />
                                        ))}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={resetPassLoading || otp.join('').length < 6}
                                        className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium text-sm py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-amber-600/10 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <span>Verify OTP</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </form>
                            </div>
                        )}

                        {step === 3 && (
                            <div>
                                <div className="flex flex-col items-center text-center mb-6">
                                    <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
                                        <KeyRound className="w-6 h-6 text-amber-500" />
                                    </div>
                                    <h2 className="text-2xl font-semibold text-white tracking-tight">Set New Password</h2>
                                    <p className="text-xs text-zinc-500 mt-1">
                                        Your OTP is verified. Please create a new password.
                                    </p>
                                </div>

                                <form onSubmit={handleForgetPassword} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">New Password</label>
                                        <div className="relative">
                                            <input
                                                type="password"
                                                required
                                                value={newPassword}
                                                onChange={(e) => setNewPassword(e.target.value)}
                                                placeholder="••••••••"
                                                className="w-full bg-[#1a150e]/80 border border-zinc-800 text-white text-sm rounded-xl px-4 py-3 pl-11 focus:outline-none focus:border-amber-500/60 transition-colors placeholder:text-zinc-600"
                                            />
                                            <Lock className="w-5 h-5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">Confirm Password</label>
                                        <div className="relative">
                                            <input
                                                type="password"
                                                required
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                placeholder="••••••••"
                                                className="w-full bg-[#1a150e]/80 border border-zinc-800 text-white text-sm rounded-xl px-4 py-3 pl-11 focus:outline-none focus:border-amber-500/60 transition-colors placeholder:text-zinc-600"
                                            />
                                            <Lock className="w-5 h-5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={resetPassLoading}
                                        className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium text-sm py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-amber-600/10 mt-2 disabled:opacity-50"
                                    >
                                        <span>Change Password</span>
                                    </button>
                                </form>
                            </div>
                        )}

                        {step === 4 && (
                            <div className="text-center py-4">
                                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                                    <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                                </div>
                                <h2 className="text-2xl font-semibold text-white tracking-tight">Password Changed!</h2>
                                <p className="text-xs text-zinc-400 mt-2">
                                    Your password has been successfully reset. You can now log in with your new credentials.
                                </p>
                                <button
                                    onClick={() => navigate('/login')}
                                    className="mt-6 w-full bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium py-3 rounded-xl border border-zinc-700/50 transition-colors"
                                >
                                    Back to Login
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default ForgetPassword;