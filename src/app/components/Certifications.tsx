'use client';

import { motion } from 'framer-motion';
import { certifications } from '@/data/certifications';
import { Award, Shield, Cpu, ExternalLink } from 'lucide-react';

export default function Certifications() {
  const getCertIcon = (name: string) => {
    if (name.includes('Networking')) return <Cpu className="text-blue-500" size={24} />;
    if (name.includes('Cybersecurity')) return <Shield className="text-green-500" size={24} />;
    return <Award className="text-purple-500" size={24} />;
  };

  return (
    <section id="certifications" className="section-container bg-gray-50">
      <h2 className="section-title">Certifications</h2>
      
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gray-100 rounded-lg">
                    {getCertIcon(cert.name)}
                  </div>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    {cert.year}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold mb-2">{cert.name}</h3>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold">C</span>
                  </div>
                  <span className="font-medium text-gray-600">{cert.issuer}</span>
                </div>
                
                <p className="text-gray-500 text-sm mb-6">
                  Professional certification demonstrating expertise in {cert.name.toLowerCase().replace('cisco ', '')}
                </p>
                
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors">
                  <ExternalLink size={16} />
                  View Credential
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Cisco Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 text-center text-white"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Shield size={32} />
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-bold">Cisco Certified</h3>
                <p className="opacity-90">Completed multiple Cisco certifications in 2024</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="px-4 py-2 bg-white/20 rounded-full">Networking</span>
              <span className="px-4 py-2 bg-white/20 rounded-full">Security</span>
              <span className="px-4 py-2 bg-white/20 rounded-full">Systems</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}