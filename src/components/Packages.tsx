import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronRight, ChevronLeft, Calendar, Users, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const packages = [
  { name: 'Cultural Express', duration: '5 Days', type: 'Heritage', image: '/images/packages/cultural_express.jpg', price: '$850', description: 'Immerse yourself in the rich history and heritage of Sri Lanka. Visit ancient temples, explore majestic ruins, and experience the vibrant local culture.' },
  { name: 'Adventure Tours', duration: '7 Days', type: 'Action', image: '/images/packages/adventure_tours.jpg', price: '$1200', description: 'Get your adrenaline pumping with our action-packed adventure tour. Trek through lush rainforests, raft down rushing rivers, and camp under the stars.' },
  { name: 'Classic Deluxe', duration: '10 Days', type: 'Luxury', image: '/images/packages/classic_deluxe.jpg', price: '$1800', description: 'Experience Sri Lanka in ultimate luxury. Stay in premium boutique hotels, enjoy private guided tours, and relax with exclusive spa treatments.' },
  { name: 'Beach Splash', duration: '6 Days', type: 'Relaxation', image: '/images/packages/beach_splash.jpg', price: '$950', description: 'Unwind on the pristine golden beaches of Sri Lanka. Perfect for sun-seekers, featuring water sports, beachside dining, and pure relaxation.' },
  { name: 'Grand Classic', duration: '14 Days', type: 'Comprehensive', image: '/images/packages/grand_classic.jpg', price: '$2200', description: 'The ultimate Sri Lankan experience. A comprehensive two-week journey covering the cultural triangle, hill country, wildlife parks, and coastal areas.' },
  { name: 'Wildlife and Nature', duration: '8 Days', type: 'Nature', image: '/images/packages/wildlife_and_nature.jpg', price: '$1350', description: 'Discover the incredible biodiversity of Sri Lanka. Go on thrilling jeep safaris to spot leopards, elephants, and exotic bird species in their natural habitats.' },
  { name: 'Romantic Gateway', duration: '7 Days', type: 'Couples', image: '/images/packages/romantic_gateway.jpg', price: '$1500', description: 'A perfectly curated romantic escape. Enjoy candlelit dinners, private sunset cruises, and secluded stays in the most picturesque locations.' },
  { name: 'Wellness & Ayurvedic', duration: '10 Days', type: 'Health', image: '/images/packages/wellness_ayurvedic.jpg', price: '$1600', description: 'Rejuvenate your mind, body, and soul. Experience traditional Ayurvedic treatments, daily yoga sessions, and mindful meditation in serene surroundings.' }
];

export function Packages() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedPackage, setSelectedPackage] = useState<typeof packages[0] | null>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -400 : 400;
      current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="packages" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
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

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex gap-4"
        >
          <button
            onClick={() => scroll('left')}
            className="w-12 h-12 rounded-full border border-black/20 flex items-center justify-center text-navy-900 hover:bg-gradient-to-r hover:from-brand-400 hover:to-brand-500 hover:text-white hover:border-transparent transition-all"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-12 h-12 rounded-full border border-black/20 flex items-center justify-center text-navy-900 hover:bg-gradient-to-r hover:from-brand-400 hover:to-brand-500 hover:text-white hover:border-transparent transition-all"
          >
            <ChevronRight size={24} />
          </button>
        </motion.div>
      </div>

      <div className="pl-6 md:pl-[max(1.5rem,calc((100vw-80rem)/2))]">
        <div ref={scrollRef} className="flex gap-6 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-12 pr-6">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              onClick={() => setSelectedPackage(pkg)}
              className="min-w-[300px] md:min-w-[400px] snap-start group cursor-pointer"
            >
              <div className="bg-white shadow-[0_4px_30px_rgba(0,0,0,0.05)] rounded-2xl overflow-hidden border border-black/10 h-full flex flex-col hover:shadow-xl transition-shadow">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-black/10 shadow-sm">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 text-sm font-medium">
                      {pkg.type}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-playfair font-semibold text-navy-900 mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-brand-400 group-hover:to-brand-500 transition-colors">
                    {pkg.name}
                  </h3>

                  <div className="flex items-center gap-6 text-gray-600 text-sm mb-6 mt-auto">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-brand-500" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-brand-500" />
                      <span>Customizable</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-black/10 flex items-center justify-between">
                    <span className="text-navy-900 font-medium">Explore Details</span>
                    <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-brand-400 group-hover:to-brand-500 group-hover:text-white transition-all">
                      <ChevronRight size={16} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedPackage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPackage(null)}
              className="absolute inset-0 bg-navy-900/80 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col md:flex-row max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedPackage(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/50 hover:bg-white backdrop-blur-md rounded-full flex items-center justify-center text-navy-900 transition-colors shadow-sm"
              >
                <X size={20} />
              </button>

              <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                <img src={selectedPackage.image} alt={selectedPackage.name} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-black/10 shadow-sm">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 text-sm font-medium">
                    {selectedPackage.type}
                  </span>
                </div>
              </div>

              <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col overflow-y-auto">
                <h3 className="text-3xl font-playfair font-bold text-navy-900 mb-2">{selectedPackage.name}</h3>
                
                <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={18} className="text-brand-500" />
                    <span className="font-medium">{selectedPackage.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users size={18} className="text-brand-500" />
                    <span className="font-medium">Customizable</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-navy-900 bg-brand-50 px-3 py-1 rounded-full">
                    <Tag size={16} className="text-brand-500" />
                    <span className="font-bold">{selectedPackage.price} / person</span>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-navy-900 mb-3">About this package</h4>
                  <p className="text-gray-600 leading-relaxed">
                    {selectedPackage.description}
                  </p>
                </div>

                <div className="mt-auto pt-6 border-t border-gray-100 flex gap-4">
                  <Link 
                    to="/packages" 
                    className="flex-1 text-center py-4 bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600 bg-[length:200%_auto] hover:bg-right text-white font-semibold rounded-xl transition-all duration-500 shadow-md hover:shadow-lg hover:-translate-y-1"
                  >
                    Proceed to Booking
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}