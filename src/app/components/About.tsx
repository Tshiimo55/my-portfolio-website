'use client';

import { motion } from 'framer-motion';
import { Target, Code, Smartphone } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section-container">
      <h2 className="section-title">About Me</h2>
      
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-primary">
                Graduate Software Engineer
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                I am a passionate Software Engineering graduate from Eduvos with hands-on 
                experience in full-stack and mobile application development. My focus is on 
                creating scalable, user-centered solutions that solve real-world problems.
              </p>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="font-medium">Bachelor of Science in Software Engineering (NQF Level 7)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-secondary rounded-full"></div>
                <span className="font-medium">Graduating in 2026</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary/10 p-6 rounded-xl text-center">
                <Code className="mx-auto mb-3 text-primary" size={32} />
                <h4 className="font-bold text-lg mb-1">Full-Stack</h4>
                <p className="text-sm text-gray-600">Development</p>
              </div>
              <div className="bg-secondary/10 p-6 rounded-xl text-center">
                <Smartphone className="mx-auto mb-3 text-secondary" size={32} />
                <h4 className="font-bold text-lg mb-1">Mobile</h4>
                <p className="text-sm text-gray-600">Applications</p>
              </div>
              <div className="bg-primary/10 p-6 rounded-xl text-center">
                <Target className="mx-auto mb-3 text-primary" size={32} />
                <h4 className="font-bold text-lg mb-1">User-Focused</h4>
                <p className="text-sm text-gray-600">Solutions</p>
              </div>
              <div className="bg-secondary/10 p-6 rounded-xl text-center">
                <div className="mx-auto mb-3 text-secondary text-2xl font-bold">15%</div>
                <h4 className="font-bold text-lg mb-1">Top</h4>
                <p className="text-sm text-gray-600">Academic</p>
              </div>
            </div>
          </div>
          
          <div className="border-t pt-8">
            <h4 className="text-xl font-bold mb-4">Career Goals</h4>
            <p className="text-gray-600 mb-4">
              Seeking software development internships or graduate programs that provide 
              mentorship, technical growth, and real-world project exposure. I aim to 
              contribute to innovative projects while expanding my expertise in modern 
              software development practices.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-full">
                Mentorship
              </span>
              <span className="px-4 py-2 bg-secondary/10 text-secondary rounded-full">
                Technical Growth
              </span>
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-full">
                Real-World Projects
              </span>
              <span className="px-4 py-2 bg-secondary/10 text-secondary rounded-full">
                Collaboration
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}