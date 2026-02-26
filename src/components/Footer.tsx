import React from 'react';
import { Twitter, ChevronUp } from 'lucide-react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-[#1b2559] w-full text-white relative">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Left Side Content */}
                    <div className="lg:col-span-8 flex flex-col space-y-5">
                        <div className="flex items-center space-x-3">
                            <div className="w-[0.15rem] h-4 bg-[#fbb34e]"></div>
                            <h3 className="text-[0.8rem] font-bold tracking-[0.15em] uppercase text-[#fbb34e]">
                                An initiative of the Sumana Trust
                            </h3>
                        </div>

                        <p className="text-[0.7rem] text-[#dedaea] max-w-[40rem] leading-[1.8]">
                            SUMANA - a global initiative for resource building in mental health, is a not-for-profit
                            organisation started by a team of dedicated mental health professionals. We aim at
                            promoting mental health awareness to reduce stigma, educate the next generation of
                            mental health and medical professionals and promote collaborative community-based
                            research to enhance mental health care delivery.
                            <a href="#" className="font-semibold text-[#fbb34e] hover:text-white transition-colors ml-1">
                                Learn more about our mission <span className="text-[0.6rem] ml-0.5">▸</span>
                            </a>
                        </p>
                    </div>

                    {/* Right Side Logo Space (Placeholder, usually for Sumana Trust Logo) */}
                    <div className="lg:col-span-4 flex lg:justify-end mt-4 lg:mt-0">
                        <div className="bg-[#f2efe6] rounded-[0.8rem] p-4 w-28 h-28 flex items-center justify-center opacity-90 shadow-inner">
                            <div className="w-12 h-12 border-[1.5px] border-[#d8d3c5] rounded-full flex items-center justify-center">
                                <div className="w-6 h-6 bg-[#d8d3c5] rounded-full opacity-60"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-[#766b9f] flex flex-col md:flex-row items-center justify-between text-[0.7rem] text-[#dedaea]">

                    {/* Footer Logo */}
                    <div className="flex items-center space-x-2.5 font-bold mb-6 md:mb-0">
                        <div className="bg-white/20 p-1.5 rounded text-white">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[1.1rem] h-[1.1rem]">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                            </svg>
                        </div>
                        <span className="text-[0.95rem] text-white tracking-wide">
                            Mental Health <span className="font-normal text-[#dedaea] text-[0.8rem]">&amp; YOU</span>
                        </span>
                    </div>

                    {/* Copyright */}
                    <div className="text-center mb-6 md:mb-0 tracking-wide text-white/50">
                        Copyright © 2023. All Rights Reserved.
                    </div>

                    {/* Socials & Top Button */}
                    <div className="flex items-center space-x-4">
                        <a href="#" className="hover:text-white hover:bg-white/20 transition-all bg-white/5 p-2.5 rounded-full transform hover:scale-110">
                            <Twitter className="w-[1.1rem] h-[1.1rem]" />
                        </a>
                        <button
                            onClick={scrollToTop}
                            className="bg-white text-[#1b2559] p-2.5 rounded-full hover:bg-slate-100 transition-all premium-shadow transform hover:scale-110"
                        >
                            <ChevronUp className="w-[1.2rem] h-[1.2rem]" />
                        </button>
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
