import React from 'react';
import { motion } from 'framer-motion';

const SectionWrapper = ({ children, id, className, delay = 0 }) => {
    return (
        <section id={id} className={`relative scroll-mt-20 ${className}`}>
            <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", stiffness: 100, damping: 20, delay }}
            >
                {children}
            </motion.div>
        </section>
    );
};

export default SectionWrapper;
