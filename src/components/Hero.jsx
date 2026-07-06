import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { auraTransition } from '../utils/animations';

export const Hero = () => {
    const { scrollYProgress } = useScroll();
    const yParallax = useTransform(scrollYProgress, [0, 1], [0, -200]);

    return (
        <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            <motion.div style={{ y: yParallax }} className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/40 z-10" />
                <img
                    src="/hero-bg.jpg"
                    alt="Latar Belakang Estetik"
                    className="w-full h-full object-cover object-[80%_20%] scale-110"
                />
            </motion.div>
            <div className="relative z-20 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...auraTransition, delay: 0.5 }}
                    className="text-6xl md:text-9xl font-serif italic"
                >
                    My Portofolio
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ ...auraTransition, delay: 1 }}
                    className="mt-6 text-sm tracking-[0.4em] uppercase font-sans text-[#c5a358]"
                >
                    Photographer & Web Developer
                </motion.p>
            </div>
        </section>
    );
};
