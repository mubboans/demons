import React from 'react';
import SectionWrapper from './SectionWrapper';
import GlitchText from './GlitchText';

const AboutSection = () => {
    return (
        <SectionWrapper id="about" className="py-20 px-6 bg-surface relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

            <div className="max-w-7xl mx-auto">

                {/* ABOUT US */}
                <div className="grid lg:grid-cols-2 gap-16 mb-24 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-8">
                            <span className="text-primary text-lg font-mono tracking-widest block mb-2">// 01</span>
                            ABOUT US
                        </h2>
                        <div className="space-y-6 text-lg text-gray-400 leading-relaxed text-justify">
                            <p>
                                <strong className="text-white">DEMONS</strong>, where innovation seamlessly blends with precision in today’s digital landscape.
                            </p>
                            <p>
                                We are an exceptional team of creative visionaries and strategic thinkers dedicated to transforming how brands convey their stories online.
                            </p>
                            <p>
                                Our goal is to enhance digital presence into powerful narratives that captivate audiences and drive meaningful engagement.
                            </p>
                            <p>
                                We specialize in providing customized digital solutions that deliver impactful results. Our services encompass comprehensive social media strategies, high-quality search engine optimization (SEO), data-driven advertising, and advanced web development. Each solution is meticulously designed to maximize the potential of the brand, ensuring sustained growth and visibility in a competitive marketplace.
                            </p>
                            <p className="text-white font-bold text-xl font-mono mt-8">
                                Let’s unleash the power of digital together.
                            </p>
                        </div>
                    </div>

                    {/* Decorative Visual */}
                    <div className="relative h-full min-h-[400px] border border-white/10 p-2 clip-path-slant bg-background/50">
                        <div className="absolute inset-0 bg-primary/5 scanlines pointer-events-none" />
                        <div className="absolute top-10 left-10 w-20 h-20 border-t-2 border-l-2 border-primary" />
                        <div className="absolute bottom-10 right-10 w-20 h-20 border-b-2 border-r-2 border-primary" />
                        <div className="h-full w-full bg-white/5 flex items-center justify-center overflow-hidden relative">
                            <img
                                src="/logoimage.png"
                                alt="DEMONS Agency Logo"
                                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        </div>
                    </div>
                </div>

                {/* VISION & MISSION */}
                <div className="grid md:grid-cols-2 gap-8">

                    {/* VISION */}
                    <div id="vision" className="scroll-mt-32 bg-background border border-white/10 p-10 relative group hover:border-primary/50 transition-colors duration-500 overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />

                        <h3 className="text-3xl font-black text-white mb-6 flex items-center gap-3">
                            <span className="text-2xl">🚀</span> OUR VISION
                        </h3>
                        <p className="text-gray-400 leading-relaxed text-lg">
                            To be the ultimate catalyst for brands, propelling them to unparalleled success through innovative and bold digital marketing strategies that disrupt the ordinary and inspire extraordinary growth.
                        </p>
                    </div>

                    {/* MISSION */}
                    <div className="bg-background border border-white/10 p-10 relative group hover:border-primary/50 transition-colors duration-500 overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />

                        <h3 className="text-3xl font-black text-white mb-6 flex items-center gap-3">
                            <span className="text-2xl">🎯</span> OUR MISSION
                        </h3>
                        <p className="text-gray-400 leading-relaxed text-lg">
                            We aspire to empower businesses to seize their digital presence, spark meaningful connections with audiences and achieve impactful, lasting results.
                        </p>
                    </div>

                </div>
            </div>
        </SectionWrapper>
    );
};

export default AboutSection;
