'use client';

import { motion } from 'framer-motion';
import { skills } from '@/data/skills';
import { 
  Code2, 
  Globe, 
  Server, 
  Smartphone, 
  Database, 
  Wrench,
  GitBranch,
  Cpu
} from 'lucide-react';

const skillIcons = {
  programming: <Code2 className="text-blue-500" size={24} />,
  frontend: <Globe className="text-green-500" size={24} />,
  backend: <Server className="text-purple-500" size={24} />,
  mobile: <Smartphone className="text-pink-500" size={24} />,
  databases: <Database className="text-yellow-500" size={24} />,
  tools: <Wrench className="text-red-500" size={24} />,
  methodologies: <GitBranch className="text-indigo-500" size={24} />,
  concepts: <Cpu className="text-teal-500" size={24} />
};

export default function Skills() {
  return (
    <section id="skills" className="section-container bg-gray-50">
      <h2 className="section-title">Technical Skills</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(skills).map(([category, items], categoryIndex) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gray-100 rounded-lg">
                {skillIcons[category as keyof typeof skillIcons]}
              </div>
              <h3 className="text-xl font-bold capitalize">
                {category.replace(/([A-Z])/g, ' $1')}
              </h3>
            </div>
            
            <div className="space-y-3">
              {items.map((skill) => (
                <div key={skill} className="flex items-center justify-between">
                  <span className="text-gray-700">{skill}</span>
                  <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.random() * 40 + 60}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="h-full bg-gradient-to-r from-primary to-secondary"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Soft Skills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }}
        className="mt-12 bg-white rounded-xl shadow-lg p-8"
      >
        <h3 className="text-2xl font-bold mb-6 text-center">Soft Skills</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {['Problem Solving', 'Team Collaboration', 'Communication', 'Adaptability', 'Time Management', 'Leadership'].map((skill) => (
            <div
              key={skill}
              className="px-6 py-3 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full border border-primary/20 hover:scale-105 transition-transform"
            >
              <span className="font-medium text-gray-700">{skill}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}