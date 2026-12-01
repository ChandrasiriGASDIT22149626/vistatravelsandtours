import React from 'react';
import { Facebook, Instagram } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-navy-900 pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-32 bg-gradient-to-r from-brand-400 to-brand-500/10 blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <a href="#home" className="flex items-center gap-2">
              <img src="/logo.png" alt="Vista Travels & Tours" className="h-12 w-auto" />
            </a>
            <p className="text-gray-400 text-sm leading-relaxed">
              Experience the true essence of Sri Lanka with our premium,
              tailor-made travel packages. Your luxury adventure begins here.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/share/17TzRmWSbm/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-gradient-to-r from-brand-400 to-brand-500 hover:text-navy-900 transition-all">
                
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/travels.vista?igsh=MWVhdHNjNXpnYTFjcw=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-gradient-to-r from-brand-400 to-brand-500 hover:text-navy-900 transition-all">
                
                <Instagram size={18} />
              </a>
              <a
                href="https://www.tiktok.com/@vista2182?_r=1&_t=ZS-966cvxKpYjV"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-gradient-to-r from-brand-400 to-brand-500 hover:text-navy-900 transition-all">
                
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-playfair font-semibold text-lg mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
              'Home',
              'Destinations',
              'Tour Packages',
              'Gallery',
              'About Us',
              'Contact'].
              map((link) =>
              <li key={link}>
                  <a
                  href={`#${link.toLowerCase().replace(' ', '-')}`}
                  className="text-gray-400 hover:text-brand-400 text-sm transition-colors flex items-center gap-2">
                  
                    <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-brand-400 to-brand-500/50"></span>
                    {link}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Packages */}
          <div>
            <h4 className="text-white font-playfair font-semibold text-lg mb-6">
              Popular Packages
            </h4>
            <ul className="space-y-3">
              {[
              'Cultural Express',
              'Adventure Tours',
              'Classic Deluxe',
              'Beach Splash',
              'Wildlife and Nature'].
              map((pkg) =>
              <li key={pkg}>
                  <a
                  href="#packages"
                  className="text-gray-400 hover:text-brand-400 text-sm transition-colors flex items-center gap-2">
                  
                    <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-brand-400 to-brand-500/50"></span>
                    {pkg}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-playfair font-semibold text-lg mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <span className="block text-white mb-1">Address:</span>
                No. 121, St. Joseph Street,<br />
                Negombo, Sri Lanka
              </li>
              <li>
                <span className="block text-white mb-1">Phone:</span>
                +94 759 300 600<br />
                +94 716 500 200 <br />
                0312 121 466
              </li>
              <li>
                <span className="block text-white mb-1">Email:</span>
                <a
                  href="mailto:hello@vistasrilanka.com"
                  className="hover:text-brand-400 transition-colors">
                  
                  hello@vistasrilanka.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Vista Travels & Tours. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-brand-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-brand-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>);

}
