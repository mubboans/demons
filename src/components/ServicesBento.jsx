import React from 'react';
import { motion } from 'framer-motion';
import { Search, MousePointerClick, Share2, PenTool } from 'lucide-react';
import SectionWrapper from './SectionWrapper';

const ServiceCard = ({ title, description, icon: Icon, className, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.5 }}
        whileHover={{ y: -5 }}
        className={`bg-surface border border-white/5 p-8 rounded-3xl hover:border-primary/50 hover:shadow-[0_0_30px_rgba(254,59,31,0.15)] transition-all duration-300 flex flex-col justify-between group ${className}`}
    >
        <div className="mb-6">
            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Icon className="w-7 h-7 stroke-[1.5] text-gray-300 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">{title}</h3>
            <p className="text-gray-400 leading-relaxed text-sm">{description}</p>
        </div>
        <div className="flex items-center text-primary font-semibold group-hover:text-white transition-colors cursor-pointer text-sm tracking-wide">
            LEARN MORE
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </div>
    </motion.div>
);

const ServicesBento = () => {
    return (
        <SectionWrapper id="services" className="py-20 px-6 bg-background relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-primary font-mono text-sm tracking-wider uppercase mb-2 block">Our Expertise</span>
                    <h2 className="text-4xl md:text-5xl font-black mb-6 text-white">Dominate Your Niche</h2>
                    <p className="text-lg text-gray-400">
                        We provide the artillery you need to win the digital war. From SEO to viral content, we handle it all.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
                    {/* SEO - Large Card */}
                    <ServiceCard
                        className="lg:col-span-7"
                        title="SEO Optimization"
                        description="Climb the ranks with technical SEO, backlinking, and semantic content strategies that search engines love."
                        icon={Search}
                        delay={0.1}
                    />

                    {/* PPC - Medium Card */}
                    <ServiceCard
                        className="lg:col-span-5"
                        title="Performance Marketing"
                        description="Stop wasting budget. Our data-driven PPC campaigns target high-intent users ready to convert."
                        icon={MousePointerClick}
                        delay={0.2}
                    />

                    {/* Social - Medium Card */}
                    <ServiceCard
                        className="lg:col-span-5"
                        title="Social Media & Viral"
                        description="Create cultural moments. We manage your presence and create content that gets shared."
                        icon={Share2}
                        delay={0.3}
                    />

                    {/* Content - Large Card */}
                    <ServiceCard
                        className="lg:col-span-7"
                        title="Content Strategy"
                        description="Words that sell. We craft compelling narratives for your brand, from blogs to video scripts."
                        icon={PenTool}
                        delay={0.4}
                    />
                </div>
            </div>
        </SectionWrapper>
    );
};

export default ServicesBento;
