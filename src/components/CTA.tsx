import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function CTA() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center h-[140%] -top-[20%]"
        style={{
          y,
          backgroundImage:
            'url("https://images.unsplash.com/photo-1533692328991-08159ff19fca?q=80&w=2940&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-navy-900/80 backdrop-blur-[2px]"></div>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-playfair font-bold text-white mb-6 leading-tight">
            Begin Your New <br className="hidden md:block" />
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500">Life Experience</span>
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-xl text-gray-300 mb-10 font-light">
            Ready to explore the wonders of Sri Lanka? Let us plan the perfect itinerary for your next adventure.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#about"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-semibold rounded-full transition-colors duration-300 w-full sm:w-auto"
            >
              About Us
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(212,168,83,0.5)" }}
              whileTap={{ scale: 0.95 }}
              href="#packages"
              className="px-8 py-4 bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600 bg-[length:200%_auto] hover:bg-right text-white font-semibold rounded-full transition-all duration-500 w-full sm:w-auto"
            >
              Explore Trip
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}