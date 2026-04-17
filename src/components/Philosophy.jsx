import React from 'react';
import { motion } from 'framer-motion';
import { auraFadeInUp } from '../utils/animations';

export const Philosophy = () => {
    return (
        <section className="py-60 px-8">
            <motion.div
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="max-w-3xl mx-auto text-center"
            >
                <motion.p variants={auraFadeInUp} className="text-3xl md:text-5xl font-serif italic leading-snug">
                    Kami percaya bahwa teknologi yang canggih harus terasa sealami hembusan nafas, dan visual yang indah harus memiliki struktur yang kuat.
                </motion.p>
                <motion.div variants={auraFadeInUp} className="mt-16 inline-block w-[1px] h-32 bg-gradient-to-b from-[#c5a358] to-transparent" />
            </motion.div>
        </section>
    );
};
