'use client';

import { motion } from 'framer-motion';
import { Trophy, Star, Target, Award, TrendingUp } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      title: 'Academic Excellence',
      description: 'Top 15% in Software Engineering program',
      icon: <Trophy className="text-yellow-500" size={32} />,
      year: '2025'
    },
    {
      title: 'Golden Key Honour Society',
      description: 'International recognition for academic achievement',
      icon: <Star className="text-blue-500" size={32} />,
      year: '2025'
    },
    {
      title: 'Dean\'s List',
      description: 'Consistent academic performance',
      icon: <Award className="text-purple-500" size={32} />,
      year: '2024-2025'
    }
  ];

  return (
    <section id="achievements" className="section-container">
      <h2 className="section-title">Awards & Achievements</h2>
      
      <div className="max-w-6xl mx-auto">
        {/* Main Achievement Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl p-8 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                <Trophy className="text-yellow-500" size={40} />
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-2">Top 15% Academic Excellence</h3>
                <p className="text-lg opacity-90">Golden Key International Honour Society Member</p>
              </div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">15%</div>
              <p className="text-sm opacity-90">Top percentile</p>
            </div>
          </div>
        </motion.div>

        {/* Other Achievements */}
        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gray-100 rounded-lg">
                  {achievement.icon}
                </div>
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  {achievement.year}
                </span>
              </div>
              
              <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
              <p className="text-gray-600 mb-4">{achievement.description}</p>
              
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Target size={16} />
                <span>Academic Recognition</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 bg-white rounded-xl shadow-lg p-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-bold">Academic Journey</h3>
            <TrendingUp className="text-green-500" size={24} />
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Academic Performance</span>
                <span className="text-primary font-bold">Top 15%</span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '85%' }}
                  transition={{ duration: 1 }}
                  viewport={{ once: true }}
                  className="h-full bg-gradient-to-r from-green-400 to-blue-500"
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Certification Completion</span>
                <span className="text-primary font-bold">100%</span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 1, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="h-full bg-gradient-to-r from-blue-400 to-purple-500"
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Project Completion</span>
                <span className="text-primary font-bold">90%</span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '90%' }}
                  transition={{ duration: 1, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="h-full bg-gradient-to-r from-purple-400 to-pink-500"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}