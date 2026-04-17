import React from 'react';
import { motion } from 'framer-motion';
import { auraFadeInUp } from '../utils/animations';

export const TheLens = () => {
    return (
        <section id="the-lens" className="py-40 px-8 md:px-24">
            <motion.div
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="max-w-6xl mx-auto"
            >
                <motion.div variants={auraFadeInUp} className="flex items-center gap-8 mb-20">
                    <h2 className="text-8xl md:text-[12rem] font-serif italic opacity-10">01</h2>
                    <div className="h-[1px] flex-grow bg-white/10" />
                    <h3 className="text-2xl font-serif tracking-widest uppercase">The Lens</h3>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
                    <motion.div
                        variants={auraFadeInUp}
                        className="md:col-span-7 aspect-[4/5] overflow-hidden group"
                    >
                        <img
                            src="/profil.jpg"
                            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                            alt="Karya Fotografi Portrait"
                        />
                    </motion.div>
                    <motion.div
                        variants={auraFadeInUp}
                        className="md:col-span-5 space-y-12"
                    >
                        <p className="font-serif text-3xl italic leading-relaxed text-[#d1d1ca]">
                            "Menangkap esensi manusia dalam momen yang paling murni dan tak terduga."
                        </p>
                        <div className="text-xs tracking-[0.2em] font-sans text-[#888]">
                            PORTRAIT / EDITORIAL / DOCUMENTARY
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};
