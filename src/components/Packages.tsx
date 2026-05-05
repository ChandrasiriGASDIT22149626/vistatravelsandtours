import React from 'react';
import { Calendar, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { packages } from '../data/packages';

export function Packages() {
  return (
    <section id="packages" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl mb-12">
        <div className="text-center md:text-left mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 font-medium tracking-[0.2em] uppercase text-sm mb-4 block"
          >
            Curated Journeys
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-playfair font-bold text-navy-900"
          >
            Tour Packages
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(index * 0.1, 0.5), duration: 0.5 }}
              className="group"
            >
              <div className="bg-white shadow-[0_4px_30px_rgba(0,0,0,0.05)] rounded-2xl overflow-hidden border border-black/10 h-full flex flex-col hover:shadow-xl transition-shadow">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-black/10 shadow-sm">
                    <span className="text-brand-600 text-xs font-semibold uppercase tracking-wider">{pkg.type}</span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-playfair font-bold text-navy-900 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-brand-400 group-hover:to-brand-500 transition-colors">
                    {pkg.name}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {pkg.locations.map(l => l.name).join(' / ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-gray-600 text-sm mb-6 mt-auto">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={16} className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users size={16} className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500" />
                      <span>Customizable</span>
                    </div>
                  </div>

                  <Link
                    to={`/quote/${pkg.id}`}
                    className="w-full py-3 bg-black hover:bg-gray-800 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg text-center block mt-auto"
                  >
                    Get Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}