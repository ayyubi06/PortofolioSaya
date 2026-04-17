export const auraTransition = {
    duration: 1.4,
    ease: [0.22, 1, 0.36, 1],
};

export const auraFadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: auraTransition,
};
