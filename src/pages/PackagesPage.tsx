import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { packages } from '../data/packages';

export function PackagesPage() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-32 pb-24 bg-white min-h-screen">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 font-medium tracking-[0.2em] uppercase text-sm mb-4 block"
                    >
                        All Packages
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-playfair font-bold text-navy-900 mb-6"
                    >
                        Choose Your Adventure
                    </motion.h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Explore our carefully curated tour packages designed to give you the most unforgettable experiences in Sri Lanka.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {packages.map((pkg, idx) => (
                        <motion.div
                            key={pkg.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: Math.min(idx * 0.1, 0.5) }}
                            className="bg-white shadow-lg rounded-2xl overflow-hidden border border-black/10 flex flex-col hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative"
                        >
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={pkg.image}
                                    alt={pkg.name}
                                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-black/10 shadow-sm">
                                    <span className="text-brand-600 text-xs font-semibold uppercase tracking-wider">{pkg.type}</span>
                                </div>
                            </div>

                            <div className="p-6 flex-1 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-xl font-playfair font-bold text-navy-900 mb-2">{pkg.name}</h3>
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                        {pkg.locations.map(l => l.name).join(' / ')}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-4 text-gray-600 text-sm mb-6">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar size={16} className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500" />
                                            <span>{pkg.duration}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Users size={16} className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500" />
                                            <span>Customizable</span>
                                        </div>
                                    </div>
                                </div>

                                <Link
                                    to={`/quote/${pkg.id}`}
                                    className="w-full py-3 bg-black hover:bg-gray-800 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg text-center block"
                                >
                                    Get Quote
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
