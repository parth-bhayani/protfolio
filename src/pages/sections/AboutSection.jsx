import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Award, Target } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const AboutSection = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('summary');

  const tabs = [
    { id: 'summary', label: t('aboutSummaryTitle'), icon: <Award size={18} /> },
    { id: 'goals', label: t('aboutGoalsTitle'), icon: <Target size={18} /> },
    { id: 'education', label: t('aboutEducationTitle'), icon: <GraduationCap size={18} /> }
  ];

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-outfit text-white mb-3"
          >
            {t('aboutTitle')}
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto">{t('aboutSub')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Visual Showcase Box */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] glassmorphism border border-purple-500/10 p-2 glow-purple group">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/40 to-transparent z-10" />
              <img
                src="/profile.jpg"
                alt="Developer Profile"
                className="w-full h-full object-cover rounded-xl transition-all duration-700"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block mb-1">Full Stack Developer</span>
                <span className="text-xl font-bold text-white font-outfit">Designing custom, fast MERN & Flutter experiences.</span>
              </div>
            </div>
          </motion.div>

          {/* Interactive Info Tabs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Tabs List */}
            <div className="flex border-b border-gray-800/80 mb-8 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 pb-4 px-4 text-sm font-semibold transition-all duration-200 border-b-2 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-purple-500 text-purple-400'
                      : 'border-transparent text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content panel */}
            <div className="min-h-[220px]">
              {activeTab === 'summary' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                    {t('aboutSummaryText')}
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-2xl font-bold text-purple-400 font-outfit block">1+ Years</span>
                      <span className="text-xs text-gray-400">Professional Experience</span>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-2xl font-bold text-cyan-400 font-outfit block">6+ Projects</span>
                      <span className="text-xs text-gray-400">Successfully Delivered</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'goals' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                    {t('aboutGoalsText')}
                  </p>
                  <div className="space-y-2.5 pt-2">
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      Build serverless microservices.
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      Incorporate AI embeddings in web dashboards.
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'education' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="relative border-l border-gray-800 pl-6 space-y-6">
                    <div className="relative">
                      <span className="absolute -left-[30px] top-1.5 w-3 h-3 rounded-full bg-purple-500" />
                      <span className="text-xs text-gray-500 font-mono">2021 - 2024</span>
                      <h4 className="text-sm font-bold text-white mt-1">Bachelor of Computer Applications</h4>
                      <p className="text-xs text-gray-400">LJ University</p>
                    </div>
                    <div className="relative">
                      <span className="absolute -left-[30px] top-1.5 w-3 h-3 rounded-full bg-cyan-500" />
                      <span className="text-xs text-gray-500 font-mono">2024 - 2026</span>
                      <h4 className="text-sm font-bold text-white mt-1">Master of Computer Applications</h4>
                      <p className="text-xs text-gray-400">LJ University</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
