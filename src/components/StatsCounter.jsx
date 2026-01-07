import React from 'react';
import SectionWrapper from './SectionWrapper';

const stats = [
    { label: 'Projects Completed', value: '450+' },
    { label: 'Ad Spend Managed', value: '$12M+' },
    { label: 'Leads Generated', value: '2.5M' },
    { label: 'Happy Clients', value: '180+' },
];

const StatsCounter = () => {
    return (
        <SectionWrapper className="py-20 bg-primary">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {stats.map((stat, index) => (
                    <div key={index} className="text-white">
                        <div className="text-4xl md:text-6xl font-black mb-2">{stat.value}</div>
                        <div className="text-black/60 font-bold uppercase tracking-widest text-sm">{stat.label}</div>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default StatsCounter;
