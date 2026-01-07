import React, { useState } from 'react';
import { Mail, Phone, MapPin, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import SectionWrapper from './SectionWrapper';

const Contact = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const validate = () => {
        let tempErrors = {};
        if (!formData.firstName) tempErrors.firstName = "First name is required";
        if (!formData.email) {
            tempErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            tempErrors.email = "Email is invalid";
        }
        if (!formData.message) tempErrors.message = "Message is required";

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validate()) {
            setIsSubmitting(true);
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            setIsSubmitting(false);
            setIsSuccess(true);
            setFormData({ firstName: '', lastName: '', email: '', message: '' });
            setTimeout(() => setIsSuccess(false), 5000);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    return (
        <SectionWrapper id="contact" className="py-20 md:py-32 px-6 bg-surface relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 bg-primary/5 scanlines pointer-events-none" />

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">

                {/* Text Content */}
                <div className="order-2 lg:order-1">
                    <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-8 animate-pulse text-primary border border-primary/30">
                        <span className="mr-2">🔴</span> READY TO START?
                    </div>

                    <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight leading-[1.1]">
                        Connect with <br /> our team
                    </h2>

                    <p className="text-xl text-gray-400 mb-12 max-w-lg">
                        Get your questions answered and uncover strategies to boost your marketing ROI and propel your business forward.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-center text-gray-300 group">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mr-4 group-hover:bg-primary group-hover:text-black transition-colors">
                                <Mail className="w-6 h-6" />
                            </div>
                            <a href="mailto:demons@demons.co.in" className="text-xl font-bold hover:text-primary transition-colors">demons@demons.co.in</a>
                        </div>
                        <div className="flex items-center text-gray-300 group">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mr-4 group-hover:bg-primary group-hover:text-black transition-colors">
                                <Phone className="w-6 h-6" />
                            </div>
                            <span className="text-xl font-bold">+91 98765 43210</span>
                        </div>
                        <div className="flex items-center text-gray-300 group">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mr-4 group-hover:bg-primary group-hover:text-black transition-colors">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <span className="text-xl font-bold">Mumbai, India</span>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="order-1 lg:order-2 bg-black/50 p-8 md:p-10 border border-white/10 rounded-[32px] backdrop-blur-md relative">
                    {isSuccess && (
                        <div className="absolute inset-0 bg-black/90 z-20 flex flex-col items-center justify-center rounded-[32px] p-8 text-center animate-in fade-in duration-300">
                            <CheckCircle className="w-16 h-16 text-primary mb-4" />
                            <h3 className="text-2xl font-black text-white mb-2">Message Sent!</h3>
                            <p className="text-gray-400">We will disturb your competitors soon.</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">First Name</label>
                                <input
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className={`w-full bg-surface border ${errors.firstName ? 'border-primary' : 'border-white/10'} rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary transition-colors`}
                                    placeholder="John"
                                />
                                {errors.firstName && <span className="text-primary text-xs mt-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" />{errors.firstName}</span>}
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Last Name</label>
                                <input
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full bg-surface border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary transition-colors"
                                    placeholder="Doe"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Email</label>
                            <input
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={`w-full bg-surface border ${errors.email ? 'border-primary' : 'border-white/10'} rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary transition-colors`}
                                placeholder="john@company.com"
                            />
                            {errors.email && <span className="text-primary text-xs mt-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" />{errors.email}</span>}
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Message</label>
                            <textarea
                                name="message"
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                                className={`w-full bg-surface border ${errors.message ? 'border-primary' : 'border-white/10'} rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary transition-colors resize-none`}
                                placeholder="Tell us about your project..."
                            />
                            {errors.message && <span className="text-primary text-xs mt-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" />{errors.message}</span>}
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="retro-btn w-full py-5 text-lg flex items-center justify-center"
                        >
                            {isSubmitting ? <Loader2 className="animate-spin w-6 h-6" /> : "INITIATE PROTOCOL"}
                        </button>
                    </form>
                </div>

            </div>
        </SectionWrapper>
    );
};

export default Contact;
