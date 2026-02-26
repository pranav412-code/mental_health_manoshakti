import React from 'react';
import { Moon } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="w-full relative z-50 pt-6 px-6 lg:px-12">
            <div className="max-w-7xl mx-auto premium-glass rounded-[2rem] px-8 py-4 flex items-center justify-between transition-all duration-300">
                {/* Logo */}
                <div className="flex items-center space-x-3 text-[#3e3473] font-bold text-xl">
                    <div className="bg-[#3e3473] p-[0.35rem] rounded-[0.4rem]">
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-[1.2rem] h-[1.2rem] text-white">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[1.1rem] tracking-tight leading-none text-[#3e3473]">MENTAL HEALTH</span>
                        <span className="text-[0.65rem] font-medium text-slate-400 leading-tight uppercase tracking-widest mt-0.5">&amp; YOU</span>
                    </div>
                </div>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center space-x-10 text-[0.8rem] font-bold text-slate-500 uppercase tracking-widest">
                    <a href="#" className="hover:text-[#5a4b9c] transition-colors hover:scale-105 transform">HOME</a>
                    <a href="#" className="hover:text-[#5a4b9c] transition-colors hover:scale-105 transform">ABOUT US</a>
                    <div className="relative group cursor-pointer">
                        <a href="#" className="text-[#5a4b9c] glow-text transition-all">TEST</a>
                        <div className="absolute -bottom-1.5 left-0 w-full h-[0.15rem] bg-[#5a4b9c] rounded-full glow-button"></div>
                    </div>
                    <a href="#" className="hover:text-[#5a4b9c] transition-colors hover:scale-105 transform">FAQS</a>
                    <a href="#" className="hover:text-[#5a4b9c] transition-colors hover:scale-105 transform">STORIES</a>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-4">
                    <button className="p-2.5 rounded-full bg-white/50 text-[#5a4b9c] hover:bg-[#5a4b9c] hover:text-white transition-all shadow-sm hover:premium-shadow transform hover:-translate-y-0.5 border border-white">
                        <Moon className="w-[1.2rem] h-[1.2rem]" />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
