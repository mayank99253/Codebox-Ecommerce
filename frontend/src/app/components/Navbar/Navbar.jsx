import React from 'react'
import Profile from '../../feature/profile/pages/profile'
import { ShoppingBag, User } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Moon } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="w-full bg-[#0C0906] text-zinc-400 px-8 py-1 flex justify-between items-center text-sm font-sans">
      {/* Left side: Name & Title */}
      <div className="flex items-center space-x-2">
        <span className="text-white font-semibold tracking-wide text-lg">CODEBOX</span>
        <span className="text-zinc-500 font-light text-xs">DIGITAL MARKETPLACE</span>
      </div>

      {/* Right side: Navigation Links & Dark Mode Toggle */}
      <div className="flex items-center space-x-10 border rounded-full ">
        <Link to='/profile'
          className="p-1 hover:text-white transition-all duration-200"
          aria-label="Toggle theme"
        >
          <User className="w-4 h-4" />
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;