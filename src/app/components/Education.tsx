'use client';

import { motion } from 'framer-motion';
import { education } from '@/data/education';
import { GraduationCap, Calendar, Building } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="section-container">
      <h2 className="section-title">Education</h2>
      
      <div className="max-w-4xl mx-auto">
        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className={`mb-8 ${index !== education.length - 1 ? 'pb-8 border-b' : ''}`}
          >
            <div className="flex items-start gap-6">
              <div className="hidden md:block">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                  <GraduationCap className="text-white" size={28} />
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-primary mb-2">{edu.degree}</h3>
                
                <div className="flex flex-wrap gap-4 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Building size={18} />
                    <span>{edu.institution}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar size={18} />
                    <span>{edu.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-2">
                  {edu.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span className="text-gray-600">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
        
        {/* Timeline visualization */}
        <div className="relative mt-12">
          <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary to-secondary"></div>
          
          {education.map((edu, index) => (
            <div
              key={index}
              className={`flex items-center mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              <div className="w-16 h-16 bg-white border-4 border-primary rounded-full flex items-center justify-center z-10">
                <div className="text-primary font-bold">{index + 1}</div>
              </div>
              
              <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <div className="bg-white p-6 rounded-xl shadow-lg ml-8 md:ml-0">
                  <h4 className="font-bold text-lg mb-2">{edu.degree}</h4>
                  <p className="text-gray-600 text-sm mb-2">{edu.institution}</p>
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                    {edu.period}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}