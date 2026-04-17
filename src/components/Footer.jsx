import React from 'react';

export const Footer = () => {
    return (
        <footer id="contact" className="py-24 px-8 md:px-24 border-t border-white/5 bg-[#050506]">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
                <div>
                    <h2 className="text-4xl font-serif italic mb-8">Mari Memulai Sesuatu.</h2>
                    <p className="font-sans text-[#888] leading-loose max-w-sm mb-12">
                        Abadikan moment kebahagian bersama, contact kami.
                    </p>
                    <a href="mailto:azkalazkia004@gmail.com" className="text-xl border-b border-[#c5a358] pb-2 hover:text-[#c5a358] transition-colors">
                        azkalazkia004@gmail.com
                    </a>
                </div>
                <div className="flex flex-col justify-end items-start md:items-end space-y-4 font-sans text-[10px] tracking-[0.3em] uppercase text-[#444]">
                    <a href="https://www.instagram.com/azzkyaaa_10?igsh=MnB3a2d5Y3AxZHU3" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
                    <a href="https://www.tiktok.com/@azzkyy_004?_r=1&_t=ZS-95bQkogD2dM" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">TikTok</a>
                    <a href="https://www.facebook.com/share/14dLTT5YYzU/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook</a>
                    <p className="mt-12 opacity-50">&copy; 2024 Aura Edition</p>
                </div>
            </div>
        </footer>
    );
};
