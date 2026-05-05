import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, ArrowLeft, X, Calendar, Users } from 'lucide-react';
import { packages } from '../data/packages';

export function QuotePage() {
  const { id } = useParams<{ id: string }>();
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [childrenCount, setChildrenCount] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const selectedPackage = packages.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!selectedPackage) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center">
        <h2 className="text-3xl font-playfair font-bold text-navy-900 mb-4">Package Not Found</h2>
        <p className="text-gray-600 mb-8">The package you are looking for does not exist or has been removed.</p>
        <Link to="/packages" className="px-8 py-3 bg-brand-500 text-navy-900 font-bold rounded-full">
          Browse All Packages
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("_subject", `New Quote Request: ${selectedPackage.name}`);

    try {
      await fetch("https://formsubmit.co/ajax/hello@vistasrilanka.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(Object.fromEntries(formData))
      });
      setIsSubmitSuccess(true);
    } catch (err) {
      console.error(err);
      alert("Failed to submit inquiry. Please try again later.");
    }
  };

  return (
    <div className="bg-[#f2f4f7] min-h-screen py-24 font-sans selection:bg-brand-500/30">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl pt-8">
        
        {/* Main Content Card Container */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-white rounded-[2rem] md:rounded-[3rem] shadow-[0_20px_60px_rgba(0,0,0,0.06)] overflow-hidden border border-gray-200"
        >
          
          {/* Hero Section Inside Card */}
          <div className="relative h-[400px] md:h-[500px] w-full">
            <img 
              src={selectedPackage.image} 
              alt={selectedPackage.name} 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/95 via-navy-900/40 to-transparent" />
            
            <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-12 lg:p-16">
              <Link to="/packages" className="w-fit text-white/90 hover:text-white flex items-center gap-2 transition-colors bg-white/10 hover:bg-white/20 px-5 py-2.5 rounded-full backdrop-blur-md border border-white/20">
                <ArrowLeft size={18} />
                <span className="font-medium tracking-wide text-sm">Back to Packages</span>
              </Link>
              
              <div>
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-block text-brand-400 bg-brand-400/10 backdrop-blur-md px-4 py-1.5 rounded-full font-bold tracking-[0.2em] uppercase text-xs mb-4 border border-brand-400/20"
                >
                  {selectedPackage.type} Tour
                </motion.span>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-white mb-2 drop-shadow-lg"
                >
                  {selectedPackage.name}
                </motion.h1>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-wrap items-center gap-6 text-white/90 mt-6"
                >
                  <div className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <Calendar size={18} className="text-brand-400" />
                    <span className="font-medium">{selectedPackage.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <Users size={18} className="text-brand-400" />
                    <span className="font-medium">Customizable Group Size</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Details Section Inside Card */}
          <div className="p-6 md:p-12 lg:p-16">
            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6 pb-10 border-b border-gray-100">
              <div>
                <h2 className="text-3xl md:text-4xl font-playfair font-bold text-navy-900 mb-3 text-center md:text-left">Tour Destinations</h2>
                <p className="text-gray-500 text-lg max-w-2xl text-center md:text-left">Explore the stunning locations included in this journey. Each stop has been carefully curated for an unforgettable experience.</p>
              </div>
              <button 
                onClick={() => setShowModal(true)}
                className="shrink-0 px-8 py-4 bg-navy-900 text-white font-bold text-lg rounded-full shadow-xl shadow-navy-900/20 hover:bg-brand-500 hover:text-navy-900 hover:shadow-brand-500/40 hover:-translate-y-1 transition-all duration-300"
              >
                Book This Tour
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {selectedPackage.locations.map((loc, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-gray-50 rounded-2xl overflow-hidden border border-black/5 flex flex-col group hover:shadow-2xl hover:shadow-black/10 transition-all duration-500"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img src={loc.image} alt={loc.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="bg-navy-900 px-5 py-4 text-center border-b-4 border-brand-500">
                    <h3 className="text-white font-bold text-xl uppercase tracking-wider mb-1">{loc.name}</h3>
                    <span className="text-brand-400 text-xs font-bold uppercase tracking-widest">{loc.duration}</span>
                  </div>
                  <div className="p-6 flex-1 flex items-center justify-center">
                    <p className="text-gray-600 text-sm leading-relaxed text-center">
                      {loc.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="flex justify-center mt-16 pt-12 border-t border-gray-100">
              <button 
                onClick={() => setShowModal(true)}
                className="px-10 py-5 bg-gradient-to-r from-brand-400 to-brand-500 text-navy-900 font-bold text-xl rounded-full shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 hover:scale-[1.02] transition-all duration-300 flex items-center gap-3"
              >
                <span>Request a Quote for this Tour</span>
                <Send size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Booking Form Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="fixed inset-0 bg-navy-900/70 backdrop-blur-sm"
            />
            
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl z-10 my-8 flex flex-col max-h-[90vh]"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 hover:text-navy-900 transition-colors z-20"
              >
                <X size={20} />
              </button>
              
              <div className="p-8 md:p-10 overflow-y-auto">
                {isSubmitSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 flex flex-col items-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                    >
                      <CheckCircle size={80} className="text-green-500 mb-6" />
                    </motion.div>
                    <h3 className="text-3xl font-playfair font-bold text-navy-900 mb-4">Inquiry Sent!</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      Thank you for your inquiry. One of our representatives will contact you shortly.
                    </p>
                    <button 
                      onClick={() => setIsSubmitSuccess(false)}
                      className="mt-8 px-6 py-2 text-brand-500 font-semibold hover:text-brand-600 transition-colors"
                    >
                      Submit another inquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="mb-8">
                      <h3 className="text-3xl font-playfair font-bold text-navy-900 mb-3">Book Your Tour</h3>
                      <p className="text-gray-500 text-sm">
                        You are requesting a quote for: <span className="font-semibold text-brand-500">{selectedPackage.name}</span>
                      </p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <input type="hidden" name="Package_Name" value={selectedPackage.name} />
                      
                      <div className="group">
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 group-focus-within:text-brand-500 transition-colors">Full Name *</label>
                        <input required type="text" name="Name" className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-5 py-3.5 text-navy-900 focus:bg-white focus:outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 transition-all" placeholder="John Doe" />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="group">
                          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 group-focus-within:text-brand-500 transition-colors">Email *</label>
                          <input required type="email" name="Email" className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-5 py-3.5 text-navy-900 focus:bg-white focus:outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 transition-all" placeholder="john@example.com" />
                        </div>
                        <div className="group">
                          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 group-focus-within:text-brand-500 transition-colors">Contact Number *</label>
                          <input required type="tel" name="Phone" className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-5 py-3.5 text-navy-900 focus:bg-white focus:outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 transition-all" placeholder="+1 234 567 890" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="group">
                          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 group-focus-within:text-brand-500 transition-colors">Date of Travel *</label>
                          <input required type="date" name="Travel_Date" className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-5 py-3.5 text-navy-900 focus:bg-white focus:outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 transition-all" />
                        </div>
                        <div className="group">
                          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 group-focus-within:text-brand-500 transition-colors">Hotel Type *</label>
                          <select required name="Hotel_Type" className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-5 py-3.5 text-navy-900 focus:bg-white focus:outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 transition-all appearance-none cursor-pointer">
                            <option value="">Select Category...</option>
                            <option value="3 Star">3 Star</option>
                            <option value="4 Star">4 Star</option>
                            <option value="5 Star & Luxury Boutique">5 Star & Luxury Boutique</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-5">
                        <div className="group">
                          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 group-focus-within:text-brand-500 transition-colors">Adults *</label>
                          <input required type="number" min="1" name="Adults" className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-5 py-3.5 text-navy-900 focus:bg-white focus:outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 transition-all" defaultValue="2" />
                        </div>
                        <div className="group">
                          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 group-focus-within:text-brand-500 transition-colors">Children</label>
                          <input type="number" min="0" name="Children" className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-5 py-3.5 text-navy-900 focus:bg-white focus:outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 transition-all" defaultValue="0" onChange={(e) => setChildrenCount(Number(e.target.value))} />
                        </div>
                      </div>

                      {childrenCount > 0 && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0, marginTop: 0 }} 
                          animate={{ opacity: 1, height: 'auto', marginTop: 20 }} 
                          className="group overflow-hidden"
                        >
                          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 group-focus-within:text-brand-500 transition-colors">Age of Children *</label>
                          <input required type="text" name="Children_Ages" placeholder="E.g., 5, 8" className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-5 py-3.5 text-navy-900 focus:bg-white focus:outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 transition-all" />
                        </motion.div>
                      )}

                      <div className="group pt-2">
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 group-focus-within:text-brand-500 transition-colors">Special Requirements (Optional)</label>
                        <textarea name="Message" rows={3} className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-5 py-3.5 text-navy-900 focus:bg-white focus:outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 transition-all resize-none" placeholder="Dietary requirements, specific interests..."></textarea>
                      </div>

                      <button 
                        type="submit" 
                        className="w-full mt-4 py-4 bg-gradient-to-r from-brand-400 to-brand-500 text-navy-900 font-bold text-lg rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 hover:shadow-xl hover:scale-[1.02]"
                      >
                        <span>Send Request</span>
                        <Send size={18} />
                      </button>
                    </form>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
