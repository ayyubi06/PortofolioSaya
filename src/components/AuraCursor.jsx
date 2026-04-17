import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const AuraCursor = () => {
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const [active, setActive] = useState(false);

    useEffect(() => {
        const move = (e) => setPos({ x: e.clientX, y: e.clientY });
        const press = () => setActive(true);
        const release = () => setActive(false);

        window.addEventListener('mousemove', move);
        window.addEventListener('mousedown', press);
        window.addEventListener('mouseup', release);

        return () => {
            window.removeEventListener('mousemove', move);
            window.removeEventListener('mousedown', press);
            window.removeEventListener('mouseup', release);
        };
    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 w-12 h-12 border border-[#c5a358]/30 rounded-full pointer-events-none z-[100] mix-blend-screen flex items-center justify-center"
            animate={{
                x: pos.x - 24,
                y: pos.y - 24,
                scale: active ? 0.8 : 1,
                borderColor: active ? "rgba(197, 163, 88, 1)" : "rgba(197, 163, 88, 0.3)"
            }}
            transition={{ type: 'spring', damping: 40, stiffness: 250, mass: 0.8 }}
        >
            <div className="w-1 h-1 bg-[#c5a358] rounded-full" />
        </motion.div>
    );
};
