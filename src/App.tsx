/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    // Smooth scroll behavior for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (!targetId) return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <AnimatePresence>
      <div className="bg-brand-dark min-h-screen selection:bg-brand-cyan selection:text-black">
        <Navbar />
        
        <main>
          <Hero />
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Services />
          </motion.div>

          <Portfolio />
          
          <Contact />
        </main>

        <Footer />

        {/* Floating WhatsApp for quick access - Immersive Aesthetic */}
        <motion.a
          href="https://wa.me/258852340888"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.5, type: "spring" }}
          whileHover={{ scale: 1.05 }}
          className="fixed bottom-8 right-8 z-50 flex items-center gap-3 bg-[#25D366]/10 backdrop-blur-xl border border-[#25D366]/40 px-5 py-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.2)] hover:bg-[#25D366]/20 transition-all group"
          title="Fale no WhatsApp"
        >
          <div className="w-2.5 h-2.5 bg-[#25D366] rounded-full group-hover:shadow-[0_0_12px_#25D366] animate-pulse"></div>
          <span className="text-[#25D366] font-bold text-xs tracking-widest uppercase">WhatsApp Direct</span>
        </motion.a>
      </div>
    </AnimatePresence>
  );
}

