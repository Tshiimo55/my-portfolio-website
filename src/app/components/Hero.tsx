/* eslint-disable react/no-unescaped-entities */
'use client';

import { motion } from 'framer-motion';
import { Download, Github, Linkedin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="section-container min-h-screen flex items-center pt-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Hello, I'm{' '}
            <span className="text-primary">Tshimologo</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-secondary font-semibold mb-6">
            Frontend & Full-Stack Developer
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Graduate Software Engineering professional with hands-on experience in 
            full-stack and mobile application development. Passionate about creating 
            scalable, user-focused solutions.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a
              href="/TSHIMOLOGO-NCHOE-CV.pdf"
              download
              className="btn-primary flex items-center gap-2"
            >
              <Download size={20} />
              Download CV
            </a>
            <a
              href="https://github.com/Tshiimo55"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center gap-2"
            >
              <Github size={20} />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/tshimologo-nchoe-560973280"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center gap-2"
            >
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
            {/* Profile image placeholder */}
            <div className="w-full h-full rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white text-4xl font-bold">TN</span>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-secondary/20"></div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-primary/20"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}