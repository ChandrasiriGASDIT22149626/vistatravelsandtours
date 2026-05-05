import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Compass, Shield, Users, Heart } from 'lucide-react';

export function AboutPage() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-white min-h-screen pt-24 pb-20">
            <div className="container mx-auto px-6 max-w-7xl">

                {/* Page Hero */}
                <div className="relative rounded-3xl overflow-hidden h-[400px] md:h-[500px] mb-20 shadow-2xl">
                    <img src="/images/about/about-hero.jpg" alt="About Us Hero" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-navy-900/40 flex items-center justify-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-center text-white"
                        >
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 font-medium tracking-[0.3em] uppercase text-sm md:text-base mb-4 block drop-shadow-md">
                                Discover Our Roots
                            </span>
                            <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-4 drop-shadow-md">About Vista</h1>
                            <p className="text-lg md:text-xl font-light text-gray-100 max-w-2xl mx-auto drop-shadow-md">
                                Crafting unforgettable Sri Lankan journeys with passion, expertise, and a touch of luxury.
                            </p>
                        </motion.div>
                    </div>
                </div>

                {/* Our Story Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6"
                    >
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 font-medium tracking-[0.2em] uppercase text-sm">
                            Our Story
                        </span>
                        <h2 className="text-4xl md:text-5xl font-playfair font-bold text-navy-900 leading-tight">
                            A Legacy of <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">Exploration</span>
                        </h2>
                        <p className="text-gray-700 text-lg leading-relaxed font-light">
                            Vista Travels and Tours was born out of a profound love for Sri Lanka. Our island home is a treasure trove of culture, wildlife, and natural beauty. For over a decade, we have been dedicated to sharing this wonder with the world.
                        </p>
                        <p className="text-gray-700 text-lg leading-relaxed font-light mt-4">
                            We carefully curate every experience, ensuring that our guests don't just visit Sri Lanka, but truly feel its heartbeat. From the moment you arrive until your departure, our commitment to excellence guarantees a seamless, luxurious adventure.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="rounded-2xl overflow-hidden shadow-2xl border border-black/10 aspect-[4/5] md:aspect-square">
                            <img src="/images/about/about-main.jpg" alt="Tea Plantation" className="w-full h-full object-cover" />
                        </div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="absolute -bottom-10 -left-10 bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-black/10 hidden md:block"
                        >
                            <div className="text-5xl font-playfair font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 mb-2">10+</div>
                            <div className="text-sm font-medium text-navy-900 uppercase tracking-wider">Years making<br />memories</div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Certifications Section */}
                <div className="mb-24 flex flex-col items-center">
                    <div className="text-center mb-10">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 font-medium tracking-[0.2em] uppercase text-sm block mb-4">Official Accreditation</span>
                        <h2 className="text-3xl md:text-4xl font-playfair font-bold text-navy-900 mb-6">Sri Lanka Tourist Board Certified</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mb-10">
                            We are proud to be fully recognized and certified by the Sri Lanka Tourism Development Authority, ensuring the highest standards of quality, safety, and reliability for your journeys.
                        </p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="rounded-2xl overflow-hidden shadow-2xl border border-black/5 max-w-3xl mx-auto bg-white p-4"
                    >
                        <img src="images/about/board.jpeg" alt="Sri Lanka Tourist Board Certificate" className="w-full h-auto object-contain rounded-xl" />
                    </motion.div>
                </div>

                {/* Core Values */}
                <div className="mb-24">
                    <div className="text-center mb-16">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 font-medium tracking-[0.2em] uppercase text-sm block mb-4">Why Choose Us</span>
                        <h2 className="text-4xl md:text-5xl font-playfair font-bold text-navy-900">Our Core Values</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: Compass, title: 'Authentic Experiences', desc: 'Real connections with local culture.' },
                            { icon: Shield, title: 'Absolute Safety', desc: 'Your well-being is our priority.' },
                            { icon: Heart, title: 'Personalized Care', desc: 'Every itinerary uniquely tailored to you.' },
                            { icon: Users, title: 'Expert Guides', desc: 'Knowledgeable and passionate locals.' }
                        ].map((val, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-8 rounded-2xl border border-black/10 shadow-lg text-center hover:-translate-y-2 transition-transform duration-300"
                            >
                                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-brand-400 to-brand-500/10 flex items-center justify-center text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 mb-6">
                                    <val.icon size={28} />
                                </div>
                                <h3 className="text-xl font-bold text-navy-900 mb-3">{val.title}</h3>
                                <p className="text-gray-600">{val.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Team Section */}
                <div>
                    <div className="text-center mb-16">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 font-medium tracking-[0.2em] uppercase text-sm block mb-4">The People Behind The Magic</span>
                        <h2 className="text-4xl md:text-5xl font-playfair font-bold text-navy-900">Meet Our Team</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: 'Michael Fernando', role: 'Founder & CEO', img: '/images/testimonials/avatar_3.jpg' },
                            { name: 'Sarah De Silva', role: 'Head of Operations', img: '/images/testimonials/avatar_1.jpg' },
                            { name: 'David Perera', role: 'Lead Tour Guide', img: '/images/testimonials/avatar_2.jpg' }
                        ].map((member, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group flex flex-col items-center"
                            >
                                <div className="w-48 h-48 rounded-full overflow-hidden mb-6 shadow-lg border-4 border-white group-hover:border-brand-500 transition-colors duration-300">
                                    <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <h3 className="text-2xl font-playfair font-bold text-navy-900 mb-1">{member.name}</h3>
                                <p className="text-brand-600 uppercase tracking-widest text-xs font-medium">{member.role}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
