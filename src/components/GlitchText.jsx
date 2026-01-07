import React from 'react';

const GlitchText = ({ text, className }) => {
    return (
        <div className={`relative inline-block group cursor-default ${className}`}>
            <span className="relative z-10">{text}</span>
            <span className="absolute top-0 left-0 -z-10 w-full h-full text-primary opacity-0 group-hover:opacity-70 group-hover:animate-glitch translate-x-[2px] translate-y-[2px] pointer-events-none transition-opacity duration-100">
                {text}
            </span>
            <span className="absolute top-0 left-0 -z-10 w-full h-full text-accent opacity-0 group-hover:opacity-70 group-hover:animate-glitch -translate-x-[2px] -translate-y-[2px] pointer-events-none transition-opacity duration-100" style={{ animationDelay: '0.1s' }}>
                {text}
            </span>
        </div>
    );
};

export default GlitchText;
