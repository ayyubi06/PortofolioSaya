import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { auraTransition } from '../utils/animations';

export const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            <nav className="fixed top-0 w-full z-50 px-8 py-8 flex justify-between items-center mix-blend-difference">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={auraTransition}
                    className="text-lg tracking-[0.3em] font-sans font-light"
                >
                    Azzkyaa_10
                </motion.div>
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="group flex flex-col gap-2 items-end focus:outline-none"
                    aria-label="Toggle Menu"
                >
                    <div className={`h-[1px] bg-white transition-all duration-500 ${menuOpen ? 'w-8 rotate-45 translate-y-2' : 'w-8'}`} />
                    <div className={`h-[1px] bg-white transition-all duration-500 ${menuOpen ? 'w-0 opacity-0' : 'w-5'}`} />
                    <div className={`h-[1px] bg-white transition-all duration-500 ${menuOpen ? 'w-8 -rotate-45 -translate-y-[6px]' : 'w-8'}`} />
                </button>
            </nav>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 bg-[#0a0a0b] flex items-center justify-center"
                    >
                        <div className="text-center space-y-8">
                            {['Home', 'The Lens', 'The Code', 'Contact'].map((item, i) => (
                                <motion.a
                                    key={item}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.1, ...auraTransition }}
                                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                                    onClick={() => setMenuOpen(false)}
                                    className="block text-5xl font-serif italic hover:text-[#c5a358] transition-colors"
                                >
                                    {item}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
