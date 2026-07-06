import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

export const Footer = () => {
    const [nama, setNama] = useState('');
    const [email, setEmail] = useState('');
    const [pesan, setPesan] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // simpan ke supabase
            const { data, error } = await supabase
                .from('pesan')
                .insert([{ nama: nama, email: email, pesan: pesan }]);

            if (error) throw error;

            // console.log("masuk sini");
            // console.log("data terkirim:", data);

            // trigger notif kalau berhasil
            if ('Notification' in window && 'serviceWorker' in navigator) {
                Notification.requestPermission().then(permission => {
                    if (permission === 'granted') {
                        navigator.serviceWorker.ready.then(registration => {
                            registration.showNotification('Sukses', {
                                body: 'Pesan berhasil dikirim!'
                            });
                        });
                    }
                });
            } else {
                alert("Pesan berhasil dikirim!");
            }

            // reset form
            setNama('');
            setEmail('');
            setPesan('');
        } catch (e) {
            // console.log("err:", e);
            alert("Terjadi kesalahan saat mengirim pesan.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <footer id="contact" className="py-24 px-8 md:px-24 border-t border-white/5 bg-[#050506]">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
                <div>
                    <h2 className="text-4xl font-serif italic mb-8">Mari Memulai Sesuatu.</h2>
                    <p className="font-sans text-[#888] leading-loose max-w-sm mb-12">
                        Abadikan moment kebahagian bersama, contact kami.
                    </p>
                    
                    <form onSubmit={handleSubmit} className="flex flex-col space-y-4 max-w-sm">
                        <input 
                            type="text" 
                            placeholder="Nama Lengkap" 
                            value={nama}
                            onChange={(e) => setNama(e.target.value)}
                            required
                            className="bg-transparent border-b border-[#444] text-white p-2 focus:outline-none focus:border-[#c5a358] transition-colors"
                        />
                        <input 
                            type="email" 
                            placeholder="Alamat Email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="bg-transparent border-b border-[#444] text-white p-2 focus:outline-none focus:border-[#c5a358] transition-colors"
                        />
                        <textarea 
                            placeholder="Pesan Anda" 
                            value={pesan}
                            onChange={(e) => setPesan(e.target.value)}
                            required
                            rows="4"
                            className="bg-transparent border-b border-[#444] text-white p-2 focus:outline-none focus:border-[#c5a358] transition-colors resize-none"
                        ></textarea>
                        <button 
                            type="submit" 
                            disabled={loading}
                            className="text-left text-xl border-b border-[#c5a358] pb-2 hover:text-[#c5a358] transition-colors mt-4 w-max"
                        >
                            {loading ? 'Mengirim...' : 'Kirim Pesan'}
                        </button>
                    </form>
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
