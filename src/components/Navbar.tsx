

const Navbar = () => {
    return (
        <nav className="w-full relative z-50 pt-6 px-6 lg:px-12">
            <div className="max-w-7xl mx-auto premium-glass rounded-[2rem] px-8 py-4 flex items-center justify-between transition-all duration-300">
                {/* Logo */}
                <div className="flex items-center space-x-3">
                    <img
                        src="/manoshanti-removebg-preview.png"
                        alt="Manoshanti Logo"
                        className="h-12 w-auto object-contain"
                    />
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
                    {/* Dark mode toggle removed as requested */}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
