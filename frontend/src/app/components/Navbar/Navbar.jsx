import React from 'react'
import Profile from '../../feature/profile/pages/profile'
import { LayoutDashboard, ShoppingBag, ShoppingCart, User } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux';
import SearchBar from '../Home/SearchBar';

const Navbar = () => {
  const { seller } = useSelector((s) => s.seller)
    const { allProductsLoading, allProducts, productLoading } = useSelector((s) => s.feature);
  
  return (
    <nav className="w-full bg-[#0C0906] text-zinc-400 px-8 py-1 flex justify-between items-center text-sm font-sans">
      {/* Left side: Name & Title */}
      <div className="flex items-center space-x-2">
        <span className="text-white font-semibold tracking-wide text-lg">CODEBOX</span>
        <span className="text-zinc-500 font-light text-xs">DIGITAL MARKETPLACE</span>
      </div>

      {/* Search Section */}
      <SearchBar/>

      {/* Right side: Navigation Links & Dark Mode Toggle */}
      <div className='flex gap-7'>
        {seller && <div className="flex items-center justify-center space-x-10 border rounded-lg mt-2 ">
          <Link to='/dashboard'
            className="p-1 hover:text-white flex gap-2 h-8 w-36 items-center justify-center transition-all duration-200"
            aria-label="Toggle theme"
          >
            <LayoutDashboard size={21} />DASHBOARD
          </Link>
        </div>}

        <div className="flex items-center justify-center space-x-10 border rounded-lg mt-2 ">
          <Link to='/package' className="p-1 h-8 w-8 hover:text-white flex gap-2 items-center justify-center transition-all duration-200">
            <ShoppingBag size={21} />
          </Link>
        </div>
        <div className="flex items-center justify-center space-x-10 border rounded-lg mt-2 ">
          <Link to='/track-orders' className="p-1 h-8 w-8 hover:text-white flex gap-2 items-center justify-center transition-all duration-200">
            <ShoppingCart size={21} />
          </Link>
        </div>

        <div className="flex items-center space-x-10 border rounded-lg mt-2 ">
          <Link to='/profile'
            className="h-8 w-8 hover:text-white transition-all duration-200 flex justify-center items-center"
            aria-label="Toggle theme"
          >
            <User size={21} />
          </Link>
        </div>


      </div>
    </nav>
  );
};

export default Navbar;