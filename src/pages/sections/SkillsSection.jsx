import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { useFetch } from '../../hooks/useFetch';
import { API_BASE_URL } from '../../context/AuthContext';
import { Code, Server, Database, Smartphone, Wrench } from 'lucide-react';

export const SkillsSection = () => {
  const { t } = useLanguage();
  const { data: skills, loading } = useFetch(`${API_BASE_URL}/skills`);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Mobile', 'Tools'];

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'Frontend': return <Code className="text-purple-400" size={16} />;
      case 'Backend': return <Server className="text-cyan-400" size={16} />;
      case 'Database': return <Database className="text-emerald-400" size={16} />;
      case 'Mobile': return <Smartphone className="text-pink-400" size={16} />;
      default: return <Wrench className="text-amber-400" size={16} />;
    }
  };

  const filteredSkills = skills
    ? selectedCategory === 'All'
      ? skills
      : skills.filter((s) => s.category.toLowerCase() === selectedCategory.toLowerCase())
    : [];

  return (
    <section id="skills" className="py-24 px-6 bg-gray-950/20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-outfit text-white mb-3"
          >
            {t('skillsTitle')}
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto">{t('skillsSub')}</p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex justify-center flex-wrap gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4.5 py-2 rounded-full text-xs font-semibold flex items-center gap-2 border transition-all ${
                selectedCategory === cat
                  ? 'bg-purple-600/25 border-purple-500 text-purple-300'
                  : 'bg-white/5 border-transparent text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat !== 'All' && getCategoryIcon(cat)}
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="p-5 glassmorphism rounded-2xl animate-pulse">
                <div className="h-4 bg-gray-800 rounded w-1/4 mb-4" />
                <div className="h-2 bg-gray-800 rounded w-full" />
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill._id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-5 glassmorphism rounded-2xl border border-gray-900 flex flex-col justify-between"
              >
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="p-1.5 rounded-lg bg-white/5 block">
                      {getCategoryIcon(skill.category)}
                    </span>
                    <span className="text-sm font-semibold text-gray-200 font-outfit">{skill.name}</span>
                  </div>
                  <span className="text-xs font-mono text-cyan-400 font-bold">{skill.level}%</span>
                </div>

                {/* Progress bar outer container */}
                <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-500 to-cyan-400"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};
