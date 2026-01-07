import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Target, Monitor, Search, Cpu } from 'lucide-react';

const WhatWeOffer = () => {
    return (
        <SectionWrapper id="what-we-offer" className="py-24 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-black text-white mb-16 text-center uppercase tracking-tighter">
                    Services <span className="text-primary">deployed.</span>
                </h2>

                {/* BENTO GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">

                    {/* SEO WARFARE - Large Card */}
                    <div className="lg:col-span-8 bento-card card-glow p-10 relative group">
                        <div className="absolute top-6 right-6 p-3 bg-white/5 rounded-2xl group-hover:bg-primary group-hover:text-black transition-colors">
                            <Search className="w-8 h-8 text-gray-400 group-hover:text-black" />
                        </div>
                        <div className="h-full flex flex-col justify-end">
                            <h3 className="text-3xl font-black text-white mb-4 uppercase">SEO & SEM Warfare</h3>
                            <p className="text-gray-400 max-w-lg text-lg">
                                Advanced digital marketing solutions that drive a consistent stream of traffic through optimised SEO and SEM strategies. We dominate the search results.
                            </p>
                        </div>
                    </div>

                    {/* TAILORED TECH - Tall Card */}
                    <div className="lg:col-span-4 lg:row-span-2 bento-card card-glow p-10 relative group bg-[#0F0F0F]">
                        <div className="absolute top-6 right-6 p-3 bg-white/5 rounded-2xl group-hover:bg-primary group-hover:text-black transition-colors">
                            <Cpu className="w-8 h-8 text-gray-400 group-hover:text-black" />
                        </div>
                        <div className="mt-12">
                            <h3 className="text-3xl font-black text-white mb-4 uppercase">Tailored Tech</h3>
                            <p className="text-gray-400 leading-relaxed mb-8">
                                Deploying technology tailored to support your business objectives, streamline your tech stack, and centralize key functionalities.
                            </p>
                            <div className="w-full h-32 bg-circuit-grid border border-white/5 rounded-xl opacity-50 skew-x-[-10deg]"></div>
                        </div>
                    </div>

                    {/* UX SIEGE - Large Card */}
                    <div className="lg:col-span-8 bento-card card-glow p-10 relative group">
                        <div className="absolute top-6 right-6 p-3 bg-white/5 rounded-2xl group-hover:bg-primary group-hover:text-black transition-colors">
                            <Monitor className="w-8 h-8 text-gray-400 group-hover:text-black" />
                        </div>
                        <div className="h-full flex flex-col justify-end">
                            <h3 className="text-3xl font-black text-white mb-4 uppercase">UX Design Siege</h3>
                            <p className="text-gray-400 max-w-lg text-lg">
                                User-centric experiences that capture valuable traffic and convert your targeted audience into loyal customers. No escape for the user.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </SectionWrapper>
    );
};

export default WhatWeOffer;
