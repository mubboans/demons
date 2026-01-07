import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Zap, Brain, Crosshair } from 'lucide-react';

const CoreValues = () => {
    return (
        <SectionWrapper id="values" className="py-20 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">
                        Core <span className="text-primary">Values</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Nimble Adaptability */}
                    <div className="bento-card card-glow p-8 flex flex-col items-center text-center group cursor-none">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                            <Zap className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-black text-white uppercase mb-2">Nimble Adaptability</h3>
                    </div>

                    {/* Trailblazing Creativity */}
                    <div className="bento-card card-glow p-8 flex flex-col items-center text-center group cursor-none">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                            <Brain className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-black text-white uppercase mb-2">Trailblazing Creativity</h3>
                    </div>

                    {/* Technological Empowerment */}
                    <div className="bento-card card-glow p-8 flex flex-col items-center text-center group cursor-none">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                            <Crosshair className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-black text-white uppercase mb-2">Technological Empowerment</h3>
                    </div>

                </div>
            </div>
        </SectionWrapper>
    );
};

export default CoreValues;
