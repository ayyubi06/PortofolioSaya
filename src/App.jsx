import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TheLens } from './components/TheLens';
import { TheCode } from './components/TheCode';
import { Philosophy } from './components/Philosophy';
import { Footer } from './components/Footer';
import { AuraCursor } from './components/AuraCursor';

const Portfolio = () => {
    return (
        <div className="min-h-screen bg-[#0a0a0b] text-[#f5f5f0] font-light selection:bg-[#c5a358] selection:text-white">
            {/* Immersive Font Styles (Cormorant Garamond & Inter) */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300&family=Inter:wght@200;300;400&display=swap');
        .font-serif { font-family: 'Cormorant Garamond', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
      `}</style>

            <Navbar />

            <Hero />

            <main className="relative z-30">
                <TheLens />
                <TheCode />
                <Philosophy />
            </main>

            <Footer />

            <AuraCursor />
        </div>
    );
};

export default function App() {
    return <Portfolio />;
}
