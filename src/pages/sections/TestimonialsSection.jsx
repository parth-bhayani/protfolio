import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { useFetch } from '../../hooks/useFetch';
import { API_BASE_URL } from '../../context/AuthContext';
import { Quote } from 'lucide-react';

export const TestimonialsSection = () => {
  const { t } = useLanguage();
  const { data: testimonials, loading } = useFetch(`${API_BASE_URL}/testimonials`);

  return (
    <section id="testimonials" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-outfit text-white mb-3"
          >
            {t('testimonialsTitle')}
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto">{t('testimonialsSub')}</p>
        </div>

        {/* Testimonial Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="glassmorphism h-48 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials && testimonials.map((test, index) => (
              <motion.div
                key={test._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="p-8 glassmorphism rounded-2xl border border-gray-900 flex flex-col justify-between relative group"
              >
                {/* Quote Icon */}
                <Quote className="absolute top-6 right-6 text-purple-500/10 group-hover:text-purple-500/25 transition-colors" size={48} />

                {/* Message */}
                <p className="text-gray-300 text-sm md:text-base italic leading-relaxed mb-6 z-10">
                  "{test.message}"
                </p>

                {/* Profile Meta */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-purple-500/20 bg-gray-950 flex items-center justify-center flex-shrink-0">
                    {test.avatar ? (
                      <img src={test.avatar} alt={test.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-xs font-bold text-gradient font-outfit">
                        {test.name.split(' ').map((n) => n[0]).join('')}
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-outfit">{test.name}</h4>
                    <span className="text-[11px] text-cyan-400 font-semibold">{test.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
