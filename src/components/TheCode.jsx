import React from 'react';
import { motion } from 'framer-motion';
import { auraFadeInUp } from '../utils/animations';

export const TheCode = () => {
    return (
        <section id="the-code" className="py-40 px-8 md:px-24 bg-[#0d0d12] transition-colors duration-1000">
            <motion.div
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="max-w-6xl mx-auto"
            >
                <motion.div variants={auraFadeInUp} className="flex items-center gap-8 mb-20 flex-row-reverse">
                    <h2 className="text-8xl md:text-[12rem] font-serif italic opacity-10">02</h2>
                    <div className="h-[1px] flex-grow bg-white/10" />
                    <h3 className="text-2xl font-serif tracking-widest uppercase">The Code</h3>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
                    {[
                        { title: "E-Commerce Luxury", role: "Arsitektur Web", img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=1000" },
                        { title: "Portfolio Motion", role: "Interaksi Kreatif", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000" }
                    ].map((project, i) => (
                        <motion.div
                            key={i}
                            variants={auraFadeInUp}
                            className="group"
                        >
                            <div className="aspect-video overflow-hidden mb-8 relative">
                                <img
                                    src={project.img}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-all duration-[1.5s] group-hover:scale-110 group-hover:blur-[2px]"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center">
                                    <span className="text-sm tracking-[0.3em] uppercase">Lihat Detail</span>
                                </div>
                            </div>
                            <h4 className="text-2xl font-serif italic">{project.title}</h4>
                            <p className="text-[10px] tracking-[0.2em] uppercase text-[#c5a358] mt-2">{project.role}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};
