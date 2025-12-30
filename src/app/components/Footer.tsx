'use client';

import { Github, Linkedin, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white">
      <div className="section-container">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6">Tshimologo Nchoe</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail size={20} className="text-primary" />
                <a href="mailto:nchoetshimologo@gmail.com" className="hover:text-primary transition-colors">
                  nchoetshimologo@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-primary" />
                <a href="tel:+27659517380" className="hover:text-primary transition-colors">
                  +27 65 951 7380
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={20} className="text-primary" />
                <span>Pretoria, South Africa</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold mb-6">Quick Links</h4>
            <div className="grid grid-cols-2 gap-4">
              <a href="#home" className="hover:text-primary transition-colors">Home</a>
              <a href="#about" className="hover:text-primary transition-colors">About</a>
              <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
              <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
              <a href="#education" className="hover:text-primary transition-colors">Education</a>
              <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold mb-6">Connect With Me</h4>
            <div className="flex gap-4 mb-6">
              <a
                href="https://github.com/Tshiimo55"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Github size={24} />
              </a>
              <a
                href="https://linkedin.com/in/tshimologo-nchoe-560973280"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:nchoetshimologo@gmail.com"
                className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Mail size={24} />
              </a>
            </div>
            <a
              href="/TSHIMOLOGO-NCHOE-CV.pdf"
              download
              className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              Download CV
            </a>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-white/10 text-center text-white/60"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p>
              © {currentYear} Tshimologo Nchoe. All rights reserved.
            </p>
            <p className="flex items-center gap-2">
              Made with <Heart size={16} className="text-red-500 fill-red-500" /> using Next.js
            </p>
            <p>
              Graduate Software Engineer | Eduvos 2025
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}