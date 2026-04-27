import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
const destinations = [
  { name: 'Mirissa', image: '/images/destinations/mirissa.jpg' },
  { name: 'Sigiriya', image: '/images/destinations/sigiriya.jpg' },
  { name: 'Jaffna', image: '/images/destinations/jaffna.jpg' },
  { name: 'Polonnaruwa', image: '/images/destinations/polonnaruwa.jpg' },
  { name: 'Yala', image: '/images/destinations/yala.jpg' },
  { name: 'Colombo', image: '/images/destinations/colombo.jpg' },
  { name: 'Hambantota', image: '/images/destinations/hambantota.jpg' },
  { name: 'Trincomalee', image: '/images/destinations/trincomalee.jpg' }
];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
};
export function Destinations() {
  return (
    <section id="destinations" className="py-24 relative z-10 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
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

            Discover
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

            Popular Travel Experiences
          </motion.h2>
          <motion.div
            initial={{
              opacity: 0,
              width: 0
            }}
            whileInView={{
              opacity: 1,
              width: '80px'
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: 0.2,
              duration: 0.8
            }}
            className="h-1 bg-gradient-to-r from-brand-400 to-brand-500 mx-auto mt-6 rounded-full" />

        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-100px'
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {destinations.map((dest) =>
            <motion.div
              key={dest.name}
              variants={itemVariants}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer">

              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="glass-card rounded-xl p-4 flex items-center justify-between border-white/20">
                  <h3 className="text-xl font-playfair font-semibold text-white">
                    {dest.name}
                  </h3>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-brand-400 to-brand-500/20 flex items-center justify-center text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 group-hover:bg-gradient-to-r group-hover:from-brand-400 group-hover:to-brand-500 group-hover:text-navy-900 transition-colors">
                    <MapPin size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}