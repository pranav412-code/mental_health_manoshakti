import React, { useState } from 'react';
import { ShieldCheck, Calendar as CalendarIcon, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const TestingFormSection = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        age: '',
        gender: '',
        date: 'Thursday, February 26, 2026',
    });

    return (
        <div className="w-full bg-transparent min-h-screen pt-12 pb-24 px-6 lg:px-12 relative overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10 items-center">

                {/* Left Content */}
                <div className="flex flex-col justify-center max-w-xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center space-x-2 bg-[#eaeef9] text-[#6d6b9d] px-4 py-2 rounded-full text-[0.65rem] font-bold tracking-widest mb-6 w-max"
                    >
                        <ShieldCheck className="w-[0.9rem] h-[0.9rem] text-[#6d6b9d]" />
                        <span className="text-[#6d6b9d]">CONFIDENTIAL & SECURE</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-5xl md:text-[3.5rem] font-bold text-[#1b2559] tracking-tight leading-[1.15] mb-1"
                    >
                        Mental Health
                    </motion.h1>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-5xl md:text-[3.5rem] font-light text-[#7b6eb1] tracking-tight leading-[1.15] mb-8"
                    >
                        Screening Test
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-[0.95rem] text-slate-500 mb-8 max-w-[28rem] leading-[1.6]"
                    >
                        Taking the first step is often the bravest part. This private screening helps you understand your wellbeing in a safe, calm environment.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex items-center space-x-2 text-[0.7rem] text-slate-400 font-medium pb-8"
                    >
                        <a href="#" className="hover:text-[#5a4b9c] transition-colors">Home</a>
                        <span className="text-[0.55rem]">▸</span>
                        <span className="text-[#5a4b9c]">Screening Test</span>
                    </motion.div>
                </div>

                {/* Right Content - Image */}
                <div className="relative w-full aspect-[4/3] max-h-[460px] ml-auto">
                    {/* Glowing decorative backdrop */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-purple-400 to-orange-300 rounded-[3rem] opacity-30 blur-2xl animate-pulse mix-blend-multiply"></div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative w-full h-full rounded-3xl overflow-hidden shadow-[0_30px_60px_rgba(31,38,135,0.15)] ring-1 ring-white/50"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                            alt="Diverse group of smiling people in black and white"
                            className="absolute inset-0 w-full h-full object-cover grayscale opacity-90 transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#5a4b9c]/20 to-transparent mix-blend-overlay"></div>
                    </motion.div>
                </div>

            </div>

            {/* Form Section */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="max-w-3xl mx-auto mt-16 lg:mt-24 mb-10 premium-glass p-8 md:p-12 rounded-[2rem] relative z-20"
            >
                <div className="mb-10 text-center md:text-left">
                    <h3 className="text-[1.35rem] font-bold text-[#5a4b9c] mb-1.5 glow-text">Patient Information</h3>
                    <p className="text-[0.8rem] text-slate-400 italic">Your responses are not stored and remain completely private to your session.</p>
                </div>

                <form className="space-y-7" onSubmit={(e) => e.preventDefault()}>
                    {/* First Name */}
                    <motion.div whileTap={{ scale: 0.99 }}>
                        <label className="block text-[0.65rem] font-bold text-[#3e3473] tracking-wider mb-2 uppercase">
                            Enter First Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="e.g. Sarah"
                            className="w-full bg-[#f8f9fa] border border-[#eff1f5] rounded-2xl px-5 py-4 text-[0.85rem] text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#5a4b9c] focus:border-transparent transition-all placeholder-slate-400 shadow-sm focus:shadow-md"
                            value={formData.firstName}
                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        />
                    </motion.div>

                    {/* Age */}
                    <motion.div whileTap={{ scale: 0.99 }}>
                        <label className="block text-[0.65rem] font-bold text-[#3e3473] tracking-wider mb-2 uppercase">
                            Enter Age (In Years) <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            placeholder="10"
                            className="w-full bg-[#f8f9fa] border border-[#eff1f5] rounded-2xl px-5 py-4 text-[0.85rem] text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#5a4b9c] focus:border-transparent transition-all placeholder-slate-400 shadow-sm focus:shadow-md"
                            value={formData.age}
                            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                        />
                    </motion.div>

                    {/* Gender */}
                    <div>
                        <label className="block text-[0.65rem] font-bold text-[#3e3473] tracking-wider mb-3 uppercase">
                            Select Gender <span className="text-red-500">*</span>
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {['Male', 'Female', 'Prefer not to state'].map((option) => (
                                <motion.label
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    key={option}
                                    className={`flex items-center p-4 border rounded-2xl cursor-pointer transition-all ${formData.gender === option ? 'border-[#5a4b9c] bg-[#f8f7fb] shadow-sm' : 'border-[#eff1f5] hover:border-[#ccd2e3] bg-white'}`}
                                >
                                    <div className={`w-[1.1rem] h-[1.1rem] rounded-full border flex items-center justify-center mr-3 transition-colors ${formData.gender === option ? 'border-[#5a4b9c]' : 'border-slate-300'}`}>
                                        <motion.div
                                            initial={false}
                                            animate={{ scale: formData.gender === option ? 1 : 0 }}
                                            className="w-[0.4rem] h-[0.4rem] rounded-full bg-[#5a4b9c]"
                                        />
                                    </div>
                                    <input
                                        type="radio"
                                        name="gender"
                                        value={option}
                                        className="hidden"
                                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                    />
                                    <span className={`text-[0.85rem] font-medium transition-colors ${formData.gender === option ? 'text-[#3e3473]' : 'text-slate-600'}`}>
                                        {option}
                                    </span>
                                </motion.label>
                            ))}
                        </div>
                    </div>

                    {/* Date */}
                    <div>
                        <label className="block text-[0.65rem] font-bold text-[#3e3473] tracking-wider mb-2 uppercase">
                            Today's Date
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                readOnly
                                className="w-full bg-[#f8f9fa] border border-[#eff1f5] rounded-2xl px-5 py-4 text-[0.85rem] text-slate-500 cursor-not-allowed"
                                value={formData.date}
                            />
                            <CalendarIcon className="absolute right-5 top-1/2 -translate-y-1/2 w-[1.15rem] h-[1.15rem] text-slate-400" />
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="pt-6 flex justify-end">
                        <button
                            type="submit"
                            className="bg-gradient-to-r from-[#6b5ca5] to-[#4a3b8c] hover:from-[#5a4b9c] hover:to-[#3e3473] text-white text-[0.8rem] font-bold py-3.5 px-8 rounded-full flex items-center space-x-2 transition-all glow-button transform hover:-translate-y-1 tracking-wider border border-white/20"
                        >
                            <span>NEXT</span>
                            <ArrowRight className="w-[1.1rem] h-[1.1rem]" />
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default TestingFormSection;
