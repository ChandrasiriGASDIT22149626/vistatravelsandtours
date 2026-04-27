import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'UK Traveler',
    text: 'Vista Travels organized the most incredible 10-day tour for our family. The attention to detail, the luxury accommodations, and our knowledgeable guide made it a trip of a lifetime.',
    avatar:
      '/images/testimonials/avatar_1.jpg'
  },
  {
    name: 'David Chen',
    role: 'Photography Enthusiast',
    text: 'From the cultural triangle to the leopard safaris in Yala, everything was perfectly paced. Their 24/7 support gave us peace of mind throughout the entire journey.',
    avatar:
      '/images/testimonials/avatar_2.jpg'
  },
  {
    name: 'Emma & James',
    role: 'Honeymooners',
    text: 'Our romantic getaway was flawless. The boutique hotels they selected were breathtaking. Highly recommend Vista Travels for anyone looking for a premium experience.',
    avatar:
      '/images/testimonials/avatar_3.jpg'
  }];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Quote Mark */}
      <div className="absolute top-10 left-10 md:top-20 md:left-20 text-black/5">
        <Quote size={200} />
      </div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 font-medium tracking-[0.2em] uppercase text-sm mb-4 block">

            Client Feedback
          </motion.span>
          <motion.h2
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: 0.1
            }}
            className="text-4xl md:text-5xl font-playfair font-bold text-navy-900">

            What Our Guests Say
          </motion.h2>
        </div>

        <div className="relative min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -20
              }}
              transition={{
                duration: 0.5
              }}
              className="bg-white shadow-[0_4px_30px_rgba(0,0,0,0.05)] rounded-3xl p-8 md:p-12 text-center border border-black/10">

              <div className="flex justify-center gap-1 mb-8">
                {[...Array(5)].map((_, i) =>
                  <Star
                    key={i}
                    size={20}
                    className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 fill-brand-500" />

                )}
              </div>

              <p className="text-xl md:text-2xl text-gray-700 font-light italic mb-10 leading-relaxed">
                "{testimonials[currentIndex].text}"
              </p>

              <div className="flex flex-col items-center">
                <img
                  src={testimonials[currentIndex].avatar}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-brand-500 mb-4" />

                <h4 className="text-navy-900 font-playfair font-semibold text-lg">
                  {testimonials[currentIndex].name}
                </h4>
                <span className="text-brand-400 text-sm">
                  {testimonials[currentIndex].role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, idx) =>
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-gradient-to-r from-brand-400 to-brand-500 w-8' : 'bg-black/10 hover:bg-black/20'}`}
                aria-label={`Go to slide ${idx + 1}`} />

            )}
          </div>
        </div>
      </div>
    </section>);

}