import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { MessageCircle, ArrowUp } from 'lucide-react';
export function FloatingElements() {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-400 to-brand-500 origin-left z-[100]"
        style={{
          scaleX
        }} />
      

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        <AnimatePresence>
          {isVisible &&
          <motion.button
            initial={{
              opacity: 0,
              scale: 0.5,
              y: 20
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              scale: 0.5,
              y: 20
            }}
            onClick={scrollToTop}
            className="w-12 h-12 bg-navy-800/80 backdrop-blur-md border border-white/10 text-white rounded-full flex items-center justify-center hover:bg-gradient-to-r from-brand-400 to-brand-500 hover:text-navy-900 transition-colors shadow-lg"
            aria-label="Scroll to top">
            
              <ArrowUp size={20} />
            </motion.button>
          }
        </AnimatePresence>

        <motion.a
          href="https://wa.me/94767984999"
          target="_blank"
          rel="noopener noreferrer"
          initial={{
            scale: 0
          }}
          animate={{
            scale: 1
          }}
          whileHover={{
            scale: 1.1
          }}
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] relative group"
          aria-label="Chat on WhatsApp">
          
          <MessageCircle size={28} />
          {/* Pulse effect */}
          <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-75"></span>
        </motion.a>
      </div>
    </>);

}