import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { useFetch } from '../../hooks/useFetch';
import { API_BASE_URL } from '../../context/AuthContext';
import { Briefcase, Calendar } from 'lucide-react';

export const ExperienceSection = () => {
  const { t } = useLanguage();
  const { data: experiences, loading } = useFetch(`${API_BASE_URL}/experiences`);

  const sortedExperiences = experiences
    ? [...experiences].sort((a, b) => a.order - b.order)
    : [];

  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-outfit text-white mb-3"
          >
            {t('experienceTitle')}
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto">{t('experienceSub')}</p>
        </div>

        {/* Timeline body */}
        {loading ? (
          <div className="space-y-8">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex gap-4 animate-pulse">
                <div className="w-10 h-10 rounded-full bg-gray-800" />
                <div className="flex-1 h-32 bg-gray-800 rounded-2xl" />
              </div>
            ))}
          </div>
        ) : (
          <div className="relative border-l-2 border-gray-900 ml-4 md:ml-6 space-y-12">
            {sortedExperiences.map((exp, index) => (
              <motion.div
                key={exp._id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative pl-8 md:pl-10 group"
              >
                {/* Timeline dot */}
                <span className="absolute -left-[13px] top-1.5 p-1.5 rounded-full bg-gray-950 border-2 border-purple-500 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                  <Briefcase size={12} />
                </span>

                {/* Content Box */}
                <div className="p-6 md:p-8 glassmorphism rounded-2xl border border-gray-900 glow-purple">
                  {/* Period tag */}
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-widest font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 mb-4">
                    <Calendar size={10} />
                    {exp.period}
                  </span>

                  <h3 className="text-base md:text-lg font-bold font-outfit text-white mb-1">
                    {exp.role}
                  </h3>
                  <h4 className="text-xs md:text-sm font-semibold text-purple-400 mb-4">
                    {exp.company}
                  </h4>
                  
                  {/* Description */}
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed whitespace-pre-line">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
