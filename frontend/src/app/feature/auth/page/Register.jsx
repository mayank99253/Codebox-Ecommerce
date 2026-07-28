import React, { useState } from 'react';
import { User, Mail, Phone, Lock, Eye, EyeOff, Code2, ArrowRight, ShieldCheck, Sparkles, Box, Layers, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hook/useAuth';
import { useSelector } from 'react-redux';
import PageLoader from '../../../components/loaders/PageLoader';
import GoogleSignInButton from '../../../components/Button/GoogleBtn';
import FacebookSignInButton from '../../../components/Button/FacebookSignInBtn';

const SignupPage = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const { handleResgiter } = useAuth()
  const { isSigning } = useSelector((state) => state.auth)
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleResgiter({
      fullname: fullName,
      email: email,
      contact: contact,
      password: password,
    })
    
  };

  if (isSigning) return <PageLoader message= "Creating Your Account..." />

    return (
      /* Full-Width Outer Container with CodeBox Background Image */
      <div className="relative h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans selection:bg-blue-500 selection:text-white overflow-hidden">
        {/* Background Image Layer */}
        <div className="h-full w-full absolute inset-0 bg-cover bg-center bg-no-repeat scale-105">
          <img
            src="/AI-Generated Office Scene _ Modern Workplace Illustration.jpg"
            alt="Office Background"
            className="h-full w-full object-cover"
          />
      <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-md" ></div>
        </div>

        {/* Main Centered Container Box */}
        <div className="relative z-10 w-full max-w-4xl max-h-[92vh] bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          {/* LEFT SIDE: Social Logins & CodeBox Perspective */}
          <div className="p-8 lg:p-12 bg-linear-to-br from-slate-50 via-blue-50/40 to-slate-100 border-b lg:border-b-0 lg:border-r border-slate-200/80 flex flex-col justify-between order-2 lg:order-1">
            <div>
              {/* Top Badge */}
              <div className="inline-flex items-center gap-2 bg-blue-100/80 border border-blue-200 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold mb-6">
                <Sparkles size={14} className="text-blue-600" />
                Join the CodeBox Developer Hub
              </div>

              <h3 className="text-2xl font-bold text-slate-900 tracking-tight leading-snug">
                Start trading static, 3D & full-stack web projects.
              </h3>

              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Create a free account to publish your source codes or purchase ready-to-deploy software assets.
              </p>

              {/* Code Categories Showcase */}
              <div className="grid grid-cols-3 gap-2 my-6">
                <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-sm flex flex-col items-center text-center">
                  <Terminal size={18} className="text-blue-600 mb-1" />
                  <span className="text-[11px] font-semibold text-slate-800">Static UI</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-sm flex flex-col items-center text-center">
                  <Box size={18} className="text-purple-600 mb-1" />
                  <span className="text-[11px] font-semibold text-slate-800">3D WebGL</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-sm flex flex-col items-center text-center">
                  <Layers size={18} className="text-emerald-600 mb-1" />
                  <span className="text-[11px] font-semibold text-slate-800">Full Stack</span>
                </div>
              </div>

              {/* Social Authentication Buttons */}
              <div className="space-y-3 pt-2 flex flex-col justify-center items-center">
                <div className="flex items-center gap-3 my-2">
                  <div className="h-px flex-1 bg-slate-200" />
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-black">
                    Instant Social Sign-Up
                  </span>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>

                {/* Google Button */}
                <GoogleSignInButton onClick={() => window.location.href = "http://localhost:3000/api/auth/v1/google"} />

                {/* Facebook Button */}
                <FacebookSignInButton />
                
              </div>
            </div>

            {/* Bottom Security Note */}
            <div className="mt-8 flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-200">
              <span className="flex items-center gap-1 font-medium">
                <ShieldCheck size={14} className="text-emerald-600" /> Verified Code Marketplace
              </span>
              <span>codeBox Marketplace</span>
            </div>
          </div>

          {/* RIGHT SIDE: Input Form */}
          <div className="p-8 lg:p-12 flex flex-col justify-between bg-white order-1 lg:order-2">
            <div>
              {/* Brand Logo */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 text-white">
                  <Code2 size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-xl font-bold tracking-tight text-slate-900">codeBox</h1>
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full uppercase border border-blue-100">
                      Marketplace
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium">Buy & Sell Website & Software Code</p>
                </div>
              </div>

              {/* Header */}
              <div className="mb-3">
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Create an account</h2>
                <p className="text-slate-500 text-sm mt-1">
                  Fill in your details below to set up your profile.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-2">
                {/* Full Name */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-700 block mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none text-slate-900 placeholder:text-slate-400 text-sm transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-700 block mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="developer@codebox.com"
                      className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none text-slate-900 placeholder:text-slate-400 text-sm transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Contact Number */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-700 block mb-1">
                    Contact Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="tel"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none text-slate-900 placeholder:text-slate-400 text-sm transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-700 block mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create password"
                      className="w-full pl-10 pr-10 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none text-slate-900 placeholder:text-slate-400 text-sm transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                  </div>
                </div>

                {/* Terms Checkbox */}
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 accent-blue-600 rounded border-slate-300"
                    required
                  />
                  <label htmlFor="terms" className="text-xs text-slate-600 cursor-pointer">
                    I agree to the <span className="text-blue-600 font-medium hover:underline">Terms of Service</span> & <span className="text-blue-600 font-medium hover:underline">Privacy Policy</span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSigning}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-500/20 active:scale-[0.99] disabled:opacity-70 mt-2"
                >
                  {isSigning ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create Free Account
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>

            <p className="text-center text-xs text-slate-500 mt-5">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 font-semibold hover:underline">
                Login
              </Link>
            </p>
          </div>

        </div>
      </div>
    );
};

export default SignupPage;