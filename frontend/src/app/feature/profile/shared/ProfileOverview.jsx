import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Mail,
  LogOut,
  Bird,
  UsersRound,
  X,
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Calendar,
  KeyRound,
  Sparkles,
  Smartphone,
  Lock,
  Eye,
  EyeOff,
  Loader2,
} from 'lucide-react';
import { useProfle } from '../hook/useProfile';
import { useAuth } from '../../auth/hook/useAuth';

const ProfileOverview = () => {
  const { user ,passwordLoading} = useSelector((s) => s.auth);
  const {handleLogout} = useAuth()
  const { handleSetPassword } = useProfle();

  const [showPasswordAlert, setShowPasswordAlert] = useState(true);
  const [setPasswordCard, setSetPasswordCard] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState({ newPassword: '', confirmPassword: '' });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPassword((prev) => ({ ...prev, [name]: value }));
  };

  const closePasswordCard = () => {
    setSetPasswordCard(false);
    setPassword({ newPassword: '', confirmPassword: '' });
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();

    await handleSetPassword(password.newPassword , password.confirmPassword)

   
  };

  // Format creation date (e.g., "August 2026")
  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    })
    : 'N/A';

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-zinc-800/60">
        <div className="flex items-center gap-5">
          <div className="relative">
            <img
              src={user?.avatar || '/avatar.jpg'}
              alt={user?.fullname}
              className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-2 border-amber-500/30 shadow-lg shadow-amber-500/5"
            />
            {user?.emailVerified && (
              <span className="absolute bottom-0 right-0 bg-amber-500 text-black p-1 rounded-full border-2 border-[#0C0906]" title="Verified Account">
                <ShieldCheck className="w-4 h-4" />
              </span>
            )}
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
                {user?.fullname || 'User'}
              </h1>
              {user?.role && (
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 capitalize">
                  {user.role}
                </span>
              )}
            </div>
            <p className="text-zinc-400 text-base leading-relaxed mt-0.5">
              {user?.email}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-950/40 hover:bg-red-900/40 text-red-400 hover:text-red-300 text-sm font-medium px-4 py-2.5 rounded-xl border border-red-500/20 hover:border-red-500/40 transition-all cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>

      {/* Actionable Alert Banner: Set Password Prompt */}
      {!user?.setPassword && showPasswordAlert && !setPasswordCard && (
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30">
          <div className="flex items-start sm:items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-amber-200">
                Set a Password for your Account
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                You logged in via Google. Setting a password allows you to sign in directly using your email.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={() => setSetPasswordCard(true)}
              className="text-xs font-medium bg-amber-500 hover:bg-amber-400 text-black px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Set Password
            </button>
            <button
              onClick={() => setShowPasswordAlert(false)}
              className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800/60 transition-colors cursor-pointer"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Set Password Card */}
      {!user?.setPassword && setPasswordCard && (
        <div className="space-y-5 p-6 rounded-xl bg-[#0C0906] border border-zinc-800/60">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold text-white tracking-tight">Set Password</h1>
              <p className="text-xs text-zinc-500 mt-0.5">Add a password so you can also log in with email.</p>
            </div>
            <button
              type="button"
              onClick={closePasswordCard}
              className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800/60 transition-colors cursor-pointer"
              aria-label="Cancel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleUpdatePassword} className="space-y-4">
            {/* New Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">New Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  name="newPassword"
                  value={password.newPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-10 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                >
                  {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">Confirm Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={password.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-10 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Success message */}
            {success && (
              <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/30 border border-emerald-500/20 rounded-lg px-3 py-2">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Password set successfully.</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={passwordLoading}
              className="w-full mt-2 flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-medium text-sm py-2.5 px-4 rounded-xl transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-amber-500/10"
            >
              {passwordLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Updating Password...</span>
                </>
              ) : (
                <span>Save Password</span>
              )}
            </button>
          </form>
        </div>
      )}

      {/* Account Details Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-medium text-white flex items-center gap-2">
          <span>Account Information</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Account Role */}
          <div className="p-4 rounded-xl bg-[#0C0906] border border-zinc-800/60 flex flex-col justify-between">
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Role</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-zinc-200 font-medium capitalize">{user?.role || 'Standard User'}</span>
              <span className="p-1.5 rounded-lg bg-zinc-800/50 text-zinc-400">
                <Sparkles className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Member Since */}
          <div className="p-4 rounded-xl bg-[#0C0906] border border-zinc-800/60 flex flex-col justify-between">
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Member Since</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-zinc-200 font-medium">{memberSince}</span>
              <span className="p-1.5 rounded-lg bg-zinc-800/50 text-zinc-400">
                <Calendar className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Authentication Provider */}
          <div className="p-4 rounded-xl bg-[#0C0906] border border-zinc-800/60 flex flex-col justify-between">
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Auth Provider</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-zinc-200 font-medium capitalize">
                {user?.authProvider === 'google' ? 'Google SSO' : user?.authProvider || 'Email & Password'}
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700/50">
                {user?.authProvider || 'Standard'}
              </span>
            </div>
          </div>

          {/* Email Verification */}
          <div className="p-4 rounded-xl bg-[#0C0906] border border-zinc-800/60 flex flex-col justify-between">
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Email Verification</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-zinc-200 font-medium">
                {user?.emailVerified ? 'Verified' : 'Unverified'}
              </span>
              {user?.emailVerified ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <XCircle className="w-4 h-4 text-amber-400" />
              )}
            </div>
          </div>

          {/* Phone Verification */}
          <div className="p-4 rounded-xl bg-[#0C0906] border border-zinc-800/60 flex flex-col justify-between">
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Phone Verification</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-zinc-200 font-medium">
                {user?.phoneVerified ? 'Verified' : 'Pending'}
              </span>
              {user?.phoneVerified ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <Smartphone className="w-4 h-4 text-zinc-500" />
              )}
            </div>
          </div>

          {/* Account ID / Security */}
          <div className="p-4 rounded-xl bg-[#0C0906] border border-zinc-800/60 flex flex-col justify-between">
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Security ID</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs font-mono text-zinc-400 truncate max-w-[150px]" title={user?._id}>
                {user?._id || 'N/A'}
              </span>
              {user?.setPassword ? (
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              ) : (
                <ShieldAlert className="w-4 h-4 text-amber-400" />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer / Social Links */}
      <div className="pt-6 border-t border-zinc-800/60 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4 text-zinc-400">
          <a href="#" className="hover:text-amber-400 transition-colors p-1" aria-label="Social Link 1">
            <Bird className="w-5 h-5" />
          </a>
          <a href="#" className="hover:text-amber-400 transition-colors p-1" aria-label="Social Link 2">
            <UsersRound className="w-5 h-5" />
          </a>
        </div>

        <a
          href={`mailto:${user?.email}`}
          className="flex items-center gap-2 text-xs text-amber-500/80 hover:text-amber-400 font-medium transition-colors"
        >
          <Mail className="w-4 h-4" />
          <span>Contact Support</span>
        </a>
      </div>
    </div>
  );
};

export default ProfileOverview;