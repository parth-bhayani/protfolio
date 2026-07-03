import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { Laptop, Database, Smartphone, GitCompare, Layout, Bug } from 'lucide-react';

export const ServicesSection = () => {
  const { t } = useLanguage();

  const services = [
    {
      title: t('serviceReactTitle'),
      desc: t('serviceReactDesc'),
      icon: <Laptop className="text-purple-400" size={24} />
    },
    {
      title: t('serviceMernTitle'),
      desc: t('serviceMernDesc'),
      icon: <Database className="text-cyan-400" size={24} />
    },
    {
      title: t('serviceFlutterTitle'),
      desc: t('serviceFlutterDesc'),
      icon: <Smartphone className="text-pink-400" size={24} />
    },
    {
      title: t('serviceApiTitle'),
      desc: t('serviceApiDesc'),
      icon: <GitCompare className="text-amber-400" size={24} />
    },
    {
      title: t('serviceDashboardTitle'),
      desc: t('serviceDashboardDesc'),
      icon: <Layout className="text-emerald-400" size={24} />
    },
    {
      title: t('serviceBugTitle'),
      desc: t('serviceBugDesc'),
      icon: <Bug className="text-red-400" size={24} />
    }
  ];

  return (
    <section id="services" className="py-24 px-6 relative">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-outfit text-white mb-3"
          >
            {t('servicesTitle')}
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto">{t('servicesSub')}</p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="p-8 glassmorphism rounded-2xl border border-gray-900 glow-purple group transition-all duration-300 flex flex-col items-start"
            >
              <div className="p-4 rounded-xl bg-white/5 group-hover:bg-purple-500/10 transition-colors mb-6">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold font-outfit text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
