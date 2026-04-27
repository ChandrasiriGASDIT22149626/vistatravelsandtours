import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, CheckCircle, Send, X } from 'lucide-react';

const packages = [
    { name: 'Cultural Express', duration: '5 Days', type: 'Heritage', image: '/images/packages/cultural_express.jpg', price: '$850' },
    { name: 'Adventure Tours', duration: '7 Days', type: 'Action', image: '/images/packages/adventure_tours.jpg', price: '$1200' },
    { name: 'Classic Deluxe', duration: '10 Days', type: 'Luxury', image: '/images/packages/classic_deluxe.jpg', price: '$1800' },
    { name: 'Beach Splash', duration: '6 Days', type: 'Relaxation', image: '/images/packages/beach_splash.jpg', price: '$950' },
    { name: 'Grand Classic', duration: '14 Days', type: 'Comprehensive', image: '/images/packages/grand_classic.jpg', price: '$2200' },
    { name: 'Wildlife and Nature', duration: '8 Days', type: 'Nature', image: '/images/packages/wildlife_and_nature.jpg', price: '$1350' },
    { name: 'Romantic Gateway', duration: '7 Days', type: 'Couples', image: '/images/packages/romantic_gateway.jpg', price: '$1500' },
    { name: 'Wellness & Ayurvedic', duration: '10 Days', type: 'Health', image: '/images/packages/wellness_ayurvedic.jpg', price: '$1600' }
];

export function PackagesPage() {
    const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
    const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        formData.append("access_key", "YOUR_ACCESS_KEY_HERE");
        formData.append("subject", `New Booking Request: ${selectedPackage}`);

        // Simulate API call for the web3forms integration when testing locally without key
        if (formData.get("access_key") === "YOUR_ACCESS_KEY_HERE") {
            console.log("Form Submitted! To receive emails, replace YOUR_ACCESS_KEY_HERE with a real Web3Forms key.");
            setIsSubmitSuccess(true);
            setTimeout(() => {
                setIsSubmitSuccess(false);
                setSelectedPackage(null);
            }, 4000);
            return;
        }

        // Actual submission logic
        try {
            await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });
            setIsSubmitSuccess(true);
            setTimeout(() => {
                setIsSubmitSuccess(false);
                setSelectedPackage(null);
            }, 4000);
        } catch (err) {
            console.error(err);
            alert("Failed to submit booking.");
        }
    };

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
                            key={pkg.name}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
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
                                    <h3 className="text-xl font-playfair font-bold text-navy-900 mb-3">{pkg.name}</h3>
                                    <div className="flex items-center justify-between text-gray-600 text-sm mb-6">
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

                                <button
                                    onClick={() => setSelectedPackage(pkg.name)}
                                    className="w-full py-3 bg-black hover:bg-gray-800 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg"
                                >
                                    Book Now
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Booking Modal */}
            <AnimatePresence>
                {selectedPackage && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm"
                            onClick={() => !isSubmitSuccess && setSelectedPackage(null)}
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-black/10 overflow-hidden flex flex-col max-h-[90vh]"
                        >
                            {isSubmitSuccess ? (
                                <div className="p-12 text-center flex flex-col items-center justify-center h-full min-h-[400px]">
                                    <CheckCircle size={64} className="text-green-500 mb-6" />
                                    <h3 className="text-3xl font-playfair font-bold text-navy-900 mb-4">Request Sent!</h3>
                                    <p className="text-gray-600 text-lg">
                                        We've received your booking request for <strong>{selectedPackage}</strong>. We will email you shortly!
                                    </p>
                                </div>
                            ) : (
                                <>
                                    <div className="p-6 border-b border-black/5 flex items-center justify-between bg-gray-50/50">
                                        <h3 className="text-2xl font-playfair font-bold text-navy-900">
                                            Book Trip
                                        </h3>
                                        <button
                                            onClick={() => !isSubmitSuccess && setSelectedPackage(null)}
                                            className="p-2 text-gray-400 hover:text-navy-900 hover:bg-gray-100 rounded-full transition-colors"
                                        >
                                            <X size={24} />
                                        </button>
                                    </div>

                                    <div className="p-6 overflow-y-auto">
                                        <p className="text-gray-600 mb-6 text-sm">
                                            Please enter your details details for the <strong>{selectedPackage}</strong> package.
                                        </p>
                                        <form onSubmit={handleSubmit} className="space-y-5">
                                            <input type="hidden" name="Package_Name" value={selectedPackage} />

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                                                <input required type="text" name="Name" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-navy-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500" placeholder="Jane Doe" />
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                                                    <input required type="email" name="Email" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-navy-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500" placeholder="jane@example.com" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                                                    <input required type="tel" name="Phone" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-navy-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500" placeholder="+1 234 567 890" />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Travel Date</label>
                                                    <input required type="date" name="Travel_Date" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-navy-900 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">No. of Guests</label>
                                                    <input required type="number" min="1" name="Guests" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-navy-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500" placeholder="2" />
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Special Requests (Optional)</label>
                                                <textarea name="Message" rows={3} className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-navy-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 resize-none" placeholder="Any dietary requirements, specific interests..."></textarea>
                                            </div>

                                            <button type="submit" className="w-full mt-2 py-4 bg-gradient-to-r from-brand-400 to-brand-500 hover:bg-brand-600 text-navy-900 font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg">
                                                <span>Submit Booking</span>
                                                <Send size={18} />
                                            </button>
                                        </form>
                                    </div>
                                </>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
