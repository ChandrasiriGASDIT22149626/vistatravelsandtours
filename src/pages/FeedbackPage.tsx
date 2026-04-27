import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Star } from 'lucide-react';

export function FeedbackPage() {
    const [rating, setRating] = useState(5);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get('Name') as string;
        const message = formData.get('Message') as string;

        // Replace with the actual WhatsApp number
        const waNumber = '94767984999';
        const text = encodeURIComponent(`New Feedback from ${name}\n\nRating: ${rating}/5 Stars\n\nMessage:\n${message}`);

        const waUrl = `https://wa.me/${waNumber}?text=${text}`;
        window.open(waUrl, '_blank');
    };

    return (
        <div className="pt-32 pb-24 bg-white min-h-screen">
            <div className="container mx-auto px-6 max-w-3xl">
                <div className="text-center mb-12">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 font-medium tracking-[0.2em] uppercase text-sm mb-4 block"
                    >
                        We Value Your Opinion
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-playfair font-bold text-navy-900 mb-6"
                    >
                        Share Your Feedback
                    </motion.h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Your feedback helps us improve our services and craft better luxury experiences in Sri Lanka.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-3xl shadow-2xl border border-black/10 p-8 md:p-12"
                >
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                            <input required type="text" name="Name" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3 text-navy-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all" placeholder="John Doe" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-4">Rate Your Experience</label>
                            <div className="flex gap-4">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setRating(star)}
                                        className={`transition-transform hover:scale-110 ${star <= rating ? 'text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500' : 'text-gray-200'}`}
                                    >
                                        <Star size={40} className={star <= rating ? 'fill-brand-500' : 'fill-transparent'} />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                            <textarea required name="Message" rows={6} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3 text-navy-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all resize-none" placeholder="Tell us what you loved or how we can improve..."></textarea>
                        </div>

                        <button type="submit" className="w-full py-4 mt-4 bg-[#25D366] hover:bg-[#1da851] text-white font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl hover:-translate-y-1">
                            <span className="text-lg">Send via WhatsApp</span>
                            <Send size={24} />
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
