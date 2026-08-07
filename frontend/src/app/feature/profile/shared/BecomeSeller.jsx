import React from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

const BecomeSeller = () => {
  const { seller } = useSelector((s) => s.seller);
  const { user } = useSelector((s) => s.auth);
  return (
    <div>
      {seller ? <div className="space-y-6">
        <h1 className="text-2xl font-bold text-white tracking-tight">Hello {user.fullname} ,This is You Local Profile</h1>
        <p className="text-zinc-400 text-sm">Start selling your code modules and products on CodeBox.</p>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm">
          Please Go to the Seller Dashboard , This Link Helps you to reach there
        </div>

        <Link to='/dashboard' className="bg-amber-600 hover:bg-amber-500 text-white font-medium px-5 py-2.5 rounded-xl transition-all">
          Seller Dashboard
        </Link>
      </div> : <div className="space-y-6">
        <h1 className="text-2xl font-bold text-white tracking-tight">Become a Seller</h1>
        <p className="text-zinc-400 text-sm">Start selling your code modules and products on CodeBox.</p>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm">
          Complete your profile details before applying for seller privileges.
        </div>

        <Link to='/apply-seller' className="bg-amber-600 hover:bg-amber-500 text-white font-medium px-5 py-2.5 rounded-xl transition-all">
          Apply Now
        </Link>
      </div>}
    </div>
  );
};

export default BecomeSeller;