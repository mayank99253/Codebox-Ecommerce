import React from 'react';

const HeroSection = () => {
  return (
    <div className="min-h-screen w-full bg-[#0C0906] text-white px-4 pb-8 font-sans">
      {/* Hero Typography Section */}
      <div className="pt-6 pb-5">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.05]">
          Design, Code & AI Workflows.
        </h1>
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.05] mt-1">
          <span className="font-serif italic text-zinc-300">Design</span> Engineer.
        </h2>
      </div>

      {/* Grid Section for Videos */}
      <div className="flex w-[90vw] justify-between h-125 border-zinc-800/50 overflow-hidden">
        
        {/* Left Media Card */}
        <div>
          <video 
            className="w-[80vw] h-full object-cover" 
            autoPlay 
            loop 
            muted 
            playsInline
          >
            <source src="/Themevideo.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

      </div>
    </div>
  );
};

export default HeroSection;