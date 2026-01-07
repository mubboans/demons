import React from 'react';
import SectionWrapper from './SectionWrapper';

const OfferSummary = () => {
    return (
        <SectionWrapper className="py-20 px-6 bg-surface border-y border-white/10">
            <div className="max-w-5xl mx-auto text-center">
                <h2 className="text-4xl font-black text-white mb-8">
                    <span className="text-3xl mr-3">🧩</span>
                    WHAT WE OFFER?
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed font-light">
                    We provide solutions that blend exceptional content, intuitive user experiences, and scalable technology. By analysing the core of your digital performance, we eliminate guesswork from your marketing strategy andsimplify the key data that matters, empowering you to make informed decisions that drive revenue growth.
                </p>
            </div>
        </SectionWrapper>
    );
};

export default OfferSummary;
