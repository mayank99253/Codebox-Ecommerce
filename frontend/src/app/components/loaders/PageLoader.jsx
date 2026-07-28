import React from 'react';
import { Code2, Loader2, Sparkles, ShieldCheck } from 'lucide-react';

const PageLoader = ({ message, subMessage = "Communicating with CodeBox " }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md transition-all duration-300">
      <div className="bg-white/95 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/60 flex flex-col items-center gap-5 max-w-xs w-full text-center animate-in fade-in zoom-in-95 duration-200">
        
        {/* Animated Icon & Spinner Wrapper */}
        <div className="relative flex items-center justify-center">
          {/* Outer Rotating Glow Ring */}
          <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
          
          {/* Inner Floating Logo Icon */}
          <div className="absolute w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-500/30 animate-pulse">
            <Code2 size={22} />
          </div>
        </div>

        {/* Message Info */}
        <div className="space-y-1">
          <h4 className="text-slate-900 font-bold text-base tracking-tight flex items-center justify-center gap-1.5">
            {message}
          </h4>
          <p className="text-xs text-slate-500 font-medium">
            {subMessage}
          </p>
        </div>

        {/* Security Badge */}
        <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 text-blue-700 px-3 py-1 rounded-full text-[10px] font-semibold">
          <Sparkles size={12} className="text-blue-600" />
          <span>Securing user profile</span>
        </div>
      </div>
    </div>
  );
};

export default PageLoader;