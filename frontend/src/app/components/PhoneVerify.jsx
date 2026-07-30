import { useState } from "react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../config/firebase";
import { Phone, KeyRound, Send, CheckCircle2, ShieldCheck } from "lucide-react";
// import { useSeller } from "../feature/seller/hook/useSeller";

const PhoneVerify = () => {
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [confirmationResult, setConfirmationResult] = useState(null);
    const [step, setStep] = useState("phone");

    // const { handleVerifyPhone } = useSeller()

    const setupRecaptcha = () => {
        if (!window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
                size: "invisible",
            });
        }
    };

    const sendOtp = async () => {
        try {
            setupRecaptcha();
            const appVerifier = window.recaptchaVerifier;
            const fullPhone = `+91${phone}`; // country code prefix

            const result = await signInWithPhoneNumber(auth, fullPhone, appVerifier);
            setConfirmationResult(result);
            setStep("otp");
        } catch (error) {
            console.error("Error sending OTP:", error);
        }
    };

    const verifyOtp = async () => {
        try {
            const result = await confirmationResult.confirm(otp);
            const idToken = await result.user.getIdToken();

            // backend ko bhejo verification ke liye
            // await handleVerifyPhone(idToken)

            console.log("Verified:", res.data);
        } catch (error) {
            console.error("Invalid OTP:", error);
        }
    };

    return (
        <div className="w-full max-w-md p-8 bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-800 shadow-2xl shadow-indigo-500/10 text-slate-100">
            {/* Header section */}
            <div className="flex flex-col items-center mb-6 text-center">
                <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400 mb-3 border border-indigo-500/20">
                    <ShieldCheck className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-semibold text-white">
                    {step === "phone" ? "Enter Phone Number" : "Verify OTP"}
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                    {step === "phone"
                        ? "We'll send you a 6-digit verification code"
                        : `Enter the code sent to ${phone || "your phone"}`}
                </p>
            </div>

            {/* Step 1: Phone Input */}
            {step === "phone" && (
                <div className="space-y-4">
                    <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            type="tel"
                            placeholder="Enter phone number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-slate-800/60 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
                        />
                    </div>

                    <button
                        onClick={sendOtp}
                        className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] font-medium text-white rounded-xl shadow-lg shadow-indigo-600/25 transition-all duration-200 flex items-center justify-center gap-2 text-sm"
                    >
                        <span>Send OTP</span>
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            )}

            {/* Step 2: OTP Input */}
            {step === "otp" && (
                <div className="space-y-4">
                    <div className="relative">
                        <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Enter OTP"
                            value={otp}
                            maxLength={6}
                            onChange={(e) => setOtp(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-slate-800/60 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 tracking-widest font-mono text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                        />
                    </div>

                    <button
                        onClick={verifyOtp}
                        className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] font-medium text-white rounded-xl shadow-lg shadow-emerald-600/25 transition-all duration-200 flex items-center justify-center gap-2 text-sm"
                    >
                        <span>Verify OTP</span>
                        <CheckCircle2 className="w-4 h-4" />
                    </button>
                </div>
            )}

            {/* Recaptcha Container */}
            <div id="recaptcha-container" className="mt-4 flex justify-center"></div>
        </div>
    );
};

export default PhoneVerify;