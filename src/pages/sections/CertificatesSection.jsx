import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { useFetch } from '../../hooks/useFetch';
import { API_BASE_URL } from '../../context/AuthContext';
import { Calendar, Award, ExternalLink } from 'lucide-react';

export const CertificatesSection = () => {
  const { t } = useLanguage();
  const { data: certificates, loading } = useFetch(`${API_BASE_URL}/certificates`);

  return (
    <section id="certificates" className="py-24 px-6 bg-gray-950/20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-outfit text-white mb-3"
          >
            {t('certificatesTitle')}
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto">{t('certificatesSub')}</p>
        </div>

        {/* Certificate Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="glassmorphism h-48 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certificates && certificates.map((cert, index) => (
              <motion.div
                key={cert._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 glassmorphism rounded-2xl border border-gray-900 flex flex-col sm:flex-row gap-6 items-center"
              >
                {/* Certificate Mock Thumbnail */}
                <div className="w-24 h-24 bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center relative">
                  {cert.image ? (
                    <img src={cert.image} alt={cert.title} className="w-full h-full object-cover" />
                  ) : (
                    <Award size={36} className="text-purple-400" />
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 text-center sm:text-left">
                  <span className="text-[10px] text-cyan-400 font-mono tracking-widest font-bold flex items-center justify-center sm:justify-start gap-1 mb-2">
                    <Calendar size={10} />
                    {new Date(cert.issueDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })}
                  </span>
                  <h3 className="text-sm md:text-base font-bold font-outfit text-white mb-1 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-4 font-semibold">{cert.issuer}</p>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 font-semibold"
                    >
                      {t('certVerify')}
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
