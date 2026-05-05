import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { PackagesPage } from './pages/PackagesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { GalleryPage } from './pages/GalleryPage';
import { Footer } from './components/Footer';
import { FloatingElements } from './components/FloatingElements';
import { QuotePage } from './pages/QuotePage';

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 z-[999] bg-white flex flex-col items-center justify-center">

            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity }}
              className="flex items-center justify-center">

              <img src="/logo.png" alt="Vista Travels & Tours" className="h-24 w-auto" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white min-h-screen font-poppins text-gray-700 selection:bg-gradient-to-r from-brand-400 to-brand-500 selection:text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/quote/:id" element={<QuotePage />} />
        </Routes>
        <Footer />
        <FloatingElements />
      </div>
    </>
  );
}