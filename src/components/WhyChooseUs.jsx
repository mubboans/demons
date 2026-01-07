import React from 'react';
import SectionWrapper from './SectionWrapper';

const WhyChooseUs = () => {
    return (
        <SectionWrapper id="why-us" className="py-20 px-6 bg-surface relative">
            <div className="absolute left-0 top-0 w-2 h-full bg-primary/20" />

            <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-black text-white mb-10 flex items-center gap-4">
                    <span className="text-3xl">⚔️</span>
                    WHAT DISTINGUISHES US?
                </h2>

                <div className="space-y-8 text-lg text-gray-400 leading-relaxed text-justify border-l border-white/10 pl-8">
                    <p>
                        Transform your digital strategy from fragmented to seamless with an integrated approach that unites digital marketing, UX design, and technology. Our digital transformation framework delivers measurable results, improves website performance, and streamlines marketing and sales processes. This approach not only enhances operational efficiency but also aligns perfectly with your business objectives.
                    </p>
                    <p>
                        We provide Organised Network Solutions through a collaborative and innovative methodology. By leveraging advanced technologies and deep industry expertise, we ensure every campaign drives impactful outcomes while staying aligned with your strategic goals.
                    </p>
                    <p>
                        Our team of skilled digital marketers blends strategic insights with creative execution, empowering your brand to stand out and succeed in today’s competitive landscape.
                    </p>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default WhyChooseUs;
