import React from 'react';
import Image from 'next/image';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#FAF7F2] dark:bg-neutral-950 p-4 md:p-8">
      {/* Container to match the "laptop" or card look from the design */}
      <div className="w-full max-w-[1100px] min-h-[650px] bg-white dark:bg-neutral-900 rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
        
        {/* Left side with Forms */}
        <div className="flex-1 flex flex-col justify-center items-center p-8 md:p-12 relative z-10">
          {children}
        </div>

        {/* Right side with Arch and Logo */}
        <div className="hidden lg:flex flex-1 relative bg-white dark:bg-neutral-900 items-end justify-center p-12 overflow-hidden">
          {/* Decorative Arch */}
          <div className="absolute bottom-0 w-[80%] h-[85%] bg-[#FADADD] dark:bg-neutral-800 rounded-t-[999px] flex flex-col items-center justify-center">
             <div className="flex flex-col items-center justify-center -mt-20 space-y-4">
                <Image
                  src="/images/logo.png"
                  alt="Logo"
                  width={220}
                  height={220}
                  priority
                  className="mix-blend-multiply dark:mix-blend-normal object-contain"
                />
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}
