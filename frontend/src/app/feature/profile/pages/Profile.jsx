import React from 'react';
import { Mail, MapPin, Link as LinkIcon, Calendar, Edit3, UsersRound , Bird } from 'lucide-react';

const Profile = () => {
  // Sample user data (Replace with dynamic props or state)
  const user = {
    name: 'Viskhan Khasiyev',
    title: 'Design Engineer & Creative Developer',
    bio: 'Crafting modern web interfaces, interactive 3D experiences, and fluid design systems.',
    location: 'San Francisco, CA',
    website: 'https://viskhan.design',
    joinedDate: 'Joined March 2023',
    email: 'hello@viskhan.design',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    stats: {
      projects: 24,
      followers: '1.2k',
      following: 180,
    },
  };

  return (
    <div className="min-h-screen bg-[#0C0906] text-zinc-300 font-sans p-6 md:p-12 flex justify-center items-start">
      <div className="w-full max-w-4xl bg-[#14100b] border border-amber-950/30 rounded-2xl p-6 md:p-8 shadow-2xl">
        
        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-zinc-800/60">
          <div className="flex items-center gap-5">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-2 border-amber-500/20"
            />
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
                {user.name}
              </h1>
              <p className="text-amber-500/90 text-sm font-medium mt-0.5">
                {user.title}
              </p>
            </div>
          </div>

          <button className="flex items-center gap-2 bg-zinc-800/80 hover:bg-zinc-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl border border-zinc-700/50 transition-colors">
            <Edit3 className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
        </div>

        {/* Bio Section */}
        <div className="py-6 border-b border-zinc-800/60">
          <p className="text-zinc-400 text-base leading-relaxed">
            {user.bio}
          </p>

          {/* User Metadata */}
          <div className="flex flex-wrap gap-y-2 gap-x-6 mt-4 text-xs md:text-sm text-zinc-500">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-zinc-400" />
              <span>{user.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <LinkIcon className="w-4 h-4 text-zinc-400" />
              <a href={user.website} target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">
                {user.website.replace('https://', '')}
              </a>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-zinc-400" />
              <span>{user.joinedDate}</span>
            </div>
          </div>
        </div>

        {/* Profile Statistics */}
        <div className="grid grid-cols-3 gap-4 py-6 border-b border-zinc-800/60 text-center">
          <div className="bg-[#1a150e]/60 p-4 rounded-xl border border-amber-950/20">
            <p className="text-2xl font-bold text-white">{user.stats.projects}</p>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mt-1">Projects</p>
          </div>
          <div className="bg-[#1a150e]/60 p-4 rounded-xl border border-amber-950/20">
            <p className="text-2xl font-bold text-white">{user.stats.followers}</p>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mt-1">Followers</p>
          </div>
          <div className="bg-[#1a150e]/60 p-4 rounded-xl border border-amber-950/20">
            <p className="text-2xl font-bold text-white">{user.stats.following}</p>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mt-1">Following</p>
          </div>
        </div>

        {/* Footer / Social Links */}
        <div className="pt-6 flex justify-between items-center">
          <div className="flex items-center gap-4 text-zinc-400">
            <a href="#" className="hover:text-white transition-colors">
              <Bird className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <UsersRound  className="w-5 h-5" />
            </a>
          </div>

          <a
            href={`mailto:${user.email}`}
            className="flex items-center gap-2 text-xs text-amber-500/80 hover:text-amber-400 font-medium transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Contact User</span>
          </a>
        </div>

      </div>
    </div>
  );
};

export default Profile
