import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useFetch } from '../../hooks/useFetch';
import { API_BASE_URL } from '../../context/AuthContext';
import { Calendar, ArrowRight, Eye } from 'lucide-react';

export const BlogSection = () => {
  const { t } = useLanguage();
  const { data: blogs, loading } = useFetch(`${API_BASE_URL}/blogs`);

  return (
    <section id="blog" className="py-24 px-6 bg-gray-950/20 relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-outfit text-white mb-3"
          >
            {t('blogTitle')}
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto">{t('blogSub')}</p>
        </div>

        {/* Blog Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="glassmorphism h-64 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs && blogs.map((blog, index) => (
              <motion.div
                key={blog._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glassmorphism rounded-2xl border border-gray-900 overflow-hidden flex flex-col h-full group"
              >
                {/* Header Image */}
                <div className="relative aspect-video bg-gray-900 overflow-hidden border-b border-gray-900">
                  <img
                    src={blog.image || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 text-[9px] uppercase font-mono tracking-widest font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    {blog.readTime}
                  </span>
                </div>

                {/* Content Details */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-[10px] text-gray-500 font-mono tracking-widest font-bold flex items-center gap-1.5 mb-3">
                      <Calendar size={10} />
                      {new Date(blog.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    </span>

                    <h3 className="text-base font-bold font-outfit text-white mb-3 line-clamp-2 leading-snug group-hover:text-purple-400 transition-colors">
                      {blog.title}
                    </h3>
                    
                    <p className="text-gray-400 text-xs line-clamp-3 leading-relaxed mb-6">
                      {blog.content.replace(/<[^>]*>/g, '').substring(0, 120)}...
                    </p>
                  </div>

                  <Link
                    to={`/blog/${blog.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors pt-2 border-t border-gray-900"
                  >
                    {t('blogReadMore')}
                    <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
