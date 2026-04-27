import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
const galleryImages = [
  '/images/gallery/gallery_1.jpg',
  '/images/gallery/gallery_2.jpg',
  '/images/gallery/gallery_3.jpg',
  '/images/gallery/gallery_4.jpg',
  '/images/gallery/gallery_5.jpg',
  '/images/gallery/gallery_6.jpg'
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  return (
    <section id="gallery" className="py-24 bg-white relative">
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

            Visual Journey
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

            Our Gallery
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

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((img, index) =>
            <motion.div
              key={index}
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
                delay: index * 0.1
              }}
              className="relative group rounded-2xl overflow-hidden cursor-pointer break-inside-avoid"
              onClick={() => setSelectedImage(img)}>

              <img
                src={img}
                alt={`Gallery image ${index + 1}`}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-110" />

              <div className="absolute inset-0 bg-navy-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-400 to-brand-500/90 flex items-center justify-center text-navy-900 scale-0 group-hover:scale-100 transition-transform duration-300 delay-100">
                  <ZoomIn size={24} />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {selectedImage &&
          <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            className="fixed inset-0 z-[100] bg-navy-900/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedImage(null)}>

            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
              onClick={() => setSelectedImage(null)}>

              <X size={32} />
            </button>
            <motion.img
              initial={{
                scale: 0.9,
                opacity: 0
              }}
              animate={{
                scale: 1,
                opacity: 1
              }}
              exit={{
                scale: 0.9,
                opacity: 0
              }}
              transition={{
                type: 'spring',
                damping: 25,
                stiffness: 300
              }}
              src={selectedImage}
              alt="Fullscreen gallery"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()} />

          </motion.div>
        }
      </AnimatePresence>
    </section>);

}