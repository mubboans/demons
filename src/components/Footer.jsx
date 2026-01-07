import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-background border-t border-white/5 py-16 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="md:col-span-1">
                    <div className="text-2xl font-black mb-4 text-white">
                        DEMONS<span className="text-primary">.</span>
                    </div>
                    <p className="text-gray-500 text-sm">
                        Digital Excellence & Marketing Optimization Network Systems.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold mb-4 text-white">Services</h4>
                    <ul className="space-y-2 text-sm text-gray-500">
                        <li><a href="#" className="hover:text-primary transition-colors">SEO Optimization</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Google Ads</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Social Media</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Content Strategy</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4 text-white">Company</h4>
                    <ul className="space-y-2 text-sm text-gray-500">
                        <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                        <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4 text-white">Connect</h4>
                    <ul className="space-y-2 text-sm text-gray-500">
                        <li><a href="#" className="hover:text-primary transition-colors">Twitter / X</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-gray-600 text-sm">
                © 2026 DEMONS Agency. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
