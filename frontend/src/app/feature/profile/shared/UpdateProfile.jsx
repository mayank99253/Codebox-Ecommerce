import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Lock, Eye, EyeOff, Loader2, ArrowRight, ArrowLeft } from 'lucide-react';
import { useProfle } from '../hook/useProfile';
import { Link } from 'react-router-dom';

const UpdateProfile = () => {
  const { user } = useSelector((s) => s.auth);
  const { profileLoading, passwordLoading } = useSelector((s) => s.profile); // adjust to your actual slice shape
  const { handleUpdateProfile, handleChangePassword } = useProfle();

  // ---- Profile form state ----
  const [profileForm, setProfileForm] = useState({
    fullname: user?.fullname || '',
    email: user?.email || '',
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    if (!profileForm.fullname.trim() && !profileForm.email.trim()) return;
    await handleUpdateProfile(profileForm.fullname.trim(), profileForm.email.trim());
  };

  const isProfileUnchanged =
    profileForm.fullname === (user?.fullname || '') && profileForm.email === (user?.email || '');

  // ---- Password form state ----
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: '',
    newPassword: '',
    confiemPassword: '',
  });
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
    if (passwordError) setPasswordError('');
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    const data = await handleChangePassword(
      passwordForm.oldPassword,
      passwordForm.newPassword,
      passwordForm.confiemPassword
    );
    if (data) {
      setPasswordForm({ oldPassword: '', newPassword: '', confiemPassword: '' });
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-10 ">

     
      {/* Update Profile */}
      <div className="space-y-6">
        <div className='flex justify-between items-center'>
          <h1 className="text-2xl font-bold text-white tracking-tight">Update Profile</h1>
        </div>
        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Full Name</label>
            <input
              type="text"
              name="fullname"
              value={profileForm.fullname}
              onChange={handleProfileChange}
              className="w-full bg-[#0C0906] border border-zinc-800 rounded-xl px-4 py-2.5 text-zinc-200 focus:outline-none focus:border-amber-500/50"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={profileForm.email}
              onChange={handleProfileChange}
              className="w-full bg-[#0C0906] border border-zinc-800 rounded-xl px-4 py-2.5 text-zinc-200 focus:outline-none focus:border-amber-500/50"
              placeholder="Enter your email"
            />
          </div>
          <button
            type="submit"
            disabled={profileLoading || isProfileUnchanged}
            className="flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-medium px-5 py-2.5 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {profileLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <span>Save Changes</span>
            )}
          </button>
        </form>
      </div>

      {/* Change Password */}
      <div className="space-y-6 pt-8 border-t border-zinc-800/60">
        <h1 className="text-2xl font-bold text-white tracking-tight">Change Password</h1>
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Old Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showOld ? 'text' : 'password'}
                name="oldPassword"
                value={passwordForm.oldPassword}
                onChange={handlePasswordChange}
                autoComplete="current-password"
                className="w-full bg-[#0C0906] border border-zinc-800 rounded-xl pl-10 pr-10 py-2.5 text-zinc-200 focus:outline-none focus:border-amber-500/50"
                placeholder="Enter current password"
              />
              <button
                type="button"
                onClick={() => setShowOld(!showOld)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 cursor-pointer"
              >
                {showOld ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">New Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showNew ? 'text' : 'password'}
                name="newPassword"
                value={passwordForm.newPassword}
                onChange={handlePasswordChange}
                autoComplete="new-password"
                className="w-full bg-[#0C0906] border border-zinc-800 rounded-xl pl-10 pr-10 py-2.5 text-zinc-200 focus:outline-none focus:border-amber-500/50"
                placeholder="Enter new password"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 cursor-pointer"
              >
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Confirm Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showConfirm ? 'text' : 'password'}
                name="confiemPassword"
                value={passwordForm.confiemPassword}
                onChange={handlePasswordChange}
                autoComplete="new-password"
                className="w-full bg-[#0C0906] border border-zinc-800 rounded-xl pl-10 pr-10 py-2.5 text-zinc-200 focus:outline-none focus:border-amber-500/50"
                placeholder="Re-enter new password"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 cursor-pointer"
              >
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {passwordError && <p className="text-xs text-red-400">{passwordError}</p>}

          <button
            type="submit"
            disabled={passwordLoading}
            className="flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-medium px-5 py-2.5 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {passwordLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Updating...</span>
              </>
            ) : (
              <span>Save Changes</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateProfile;