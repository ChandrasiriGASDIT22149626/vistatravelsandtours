import React, { lazy } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative">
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

            Get In Touch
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

            Plan Your Journey
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info & Map */}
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
            className="space-y-8">

            <div className="bg-white shadow-[0_4px_30px_rgba(0,0,0,0.05)] p-8 rounded-2xl border border-black/10">
              <h3 className="text-2xl font-playfair font-semibold text-navy-900 mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-brand-400 to-brand-500/10 flex items-center justify-center text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Call Us</p>
                    <p className="text-navy-900">+94 759 300 600</p>
                    <p className="text-navy-900">+94 716 500 200</p>
                    <p className="text-navy-900">0312 121 466</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-brand-400 to-brand-500/10 flex items-center justify-center text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Email Us</p>
                    <a
                      href="mailto:hello@vistasrilanka.com"
                      className="text-navy-900 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-brand-400 hover:to-brand-500 transition-colors">

                      hello@vistasrilanka.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-brand-400 to-brand-500/10 flex items-center justify-center text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Location</p>
                    <p className="text-navy-900">No. 121, St. Joseph Street, Negombo, Sri Lanka</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="h-64 rounded-2xl overflow-hidden bg-white shadow-md border border-black/10 p-2">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4047271.299996071!2d78.46168541249688!3d7.85173151241164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2593cf65a1e9d%3A0xe13da4b400e2d38c!2sSri%20Lanka!5e0!3m2!1sen!2sus!4v1709669000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  borderRadius: '0.75rem'
                }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sri Lanka Map">
              </iframe>
            </div>
          </motion.div>

          {/* Contact Form */}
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
            }}>

            <form 
              action="https://formsubmit.co/hello@vistasrilanka.com" 
              method="POST"
              className="bg-white shadow-lg p-8 md:p-10 rounded-2xl border border-black/10 h-full flex flex-col justify-between"
            >
              <input type="hidden" name="_subject" value="New Contact Message!" />
              <div>
                <h3 className="text-2xl font-playfair font-semibold text-navy-900 mb-8">
                  Send a Message
                </h3>

                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-600 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="Name"
                      required
                      className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-navy-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                      placeholder="John Doe" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-600 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="Email"
                        required
                        className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-navy-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                        placeholder="john@example.com" />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-600 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="Phone"
                        required
                        className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-navy-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                        placeholder="+1 234 567 890" />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-600 mb-2">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="Message"
                      required
                      rows={4}
                      className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-navy-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all resize-none"
                      placeholder="Tell us about your dream trip...">
                    </textarea>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="mt-8 w-full py-4 bg-gradient-to-r from-brand-400 to-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg">
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>);

}
