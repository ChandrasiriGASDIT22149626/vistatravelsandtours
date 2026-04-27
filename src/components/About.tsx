import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Compass, Clock, Globe2 } from 'lucide-react';
export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-white">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-r from-brand-400 to-brand-500/5 blur-[120px]" />
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[60%] rounded-full bg-purple-500/5 blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{
              opacity: 0,
              x: -50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}
            className="relative">

            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
              <img
                src="/images/about/about-main.jpg"
                alt="Sri Lanka Tea Plantation"
                className="w-full h-full object-cover" />

              <div className="absolute inset-0 bg-navy-900/20 mix-blend-multiply" />
            </div>

            {/* Floating Experience Badge */}
            <motion.div
              initial={{
                y: 20,
                opacity: 0
              }}
              whileInView={{
                y: 0,
                opacity: 1
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: 0.4,
                duration: 0.6
              }}
              className="absolute -bottom-8 -right-8 backdrop-blur-xl bg-white/60 p-6 rounded-2xl border border-black/10 shadow-xl hidden md:block">

              <div className="text-5xl font-playfair font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 mb-1">
                10+
              </div>
              <div className="text-sm font-medium text-gray-700 uppercase tracking-wider">
                Years of
                <br />
                Experience
              </div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{
              opacity: 0,
              x: 50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}>

            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
              About Vista Travels
            </span>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-navy-900 mb-6 leading-tight">
              Crafting Unforgettable <br />
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">
                Sri Lankan Journeys
              </span>
            </h2>
            <p className="text-gray-700 mb-8 text-lg leading-relaxed font-light">
              We are passionate about showcasing the true essence of Sri Lanka.
              From the misty mountains of the central highlands to the golden
              sandy beaches, we provide premium, tailor-made travel experiences
              that turn your vacation into a lifelong memory.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              <div className="bg-white shadow-lg p-5 rounded-xl border border-black/10 hover:border-brand-500/30 transition-colors group">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-400 to-brand-500/10 flex items-center justify-center text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 mb-4 group-hover:scale-110 transition-transform">
                  <Compass size={24} />
                </div>
                <h4 className="text-navy-900 font-semibold text-lg mb-2">
                  Customized Tours
                </h4>
                <p className="text-sm text-gray-600">
                  Tailor-made itineraries designed specifically for your
                  preferences.
                </p>
              </div>

              <div className="bg-white shadow-lg p-5 rounded-xl border border-black/10 hover:border-brand-500/30 transition-colors group">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-400 to-brand-500/10 flex items-center justify-center text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 mb-4 group-hover:scale-110 transition-transform">
                  <Clock size={24} />
                </div>
                <h4 className="text-navy-900 font-semibold text-lg mb-2">
                  24/7 Support
                </h4>
                <p className="text-sm text-gray-600">
                  Round-the-clock assistance throughout your entire journey.
                </p>
              </div>

              <div className="bg-white shadow-lg p-5 rounded-xl border border-black/10 hover:border-brand-500/30 transition-colors group sm:col-span-2">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-400 to-brand-500/10 flex items-center justify-center text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 mb-4 group-hover:scale-110 transition-transform">
                  <Globe2 size={24} />
                </div>
                <h4 className="text-navy-900 font-semibold text-lg mb-2">
                  Global Destinations
                </h4>
                <p className="text-sm text-gray-600">
                  Expert knowledge covering every corner of the island.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}