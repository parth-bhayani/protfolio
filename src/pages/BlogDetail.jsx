import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { API_BASE_URL } from '../context/AuthContext';
import { Calendar, User, ArrowLeft, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export const BlogDetail = () => {
  const { slug } = useParams();
  const { data: blog, loading, error } = useFetch(`${API_BASE_URL}/blogs/${slug}`);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white p-6">
        <h2 className="text-2xl font-bold font-outfit mb-4">Blog Article Not Found</h2>
        <Link to="/" className="text-sm font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1.5">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-32 pb-24 px-6 relative z-10"
    >
      <div className="max-w-3xl mx-auto">
        {/* Back navigation link */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 mb-8 transition-colors group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        {/* Article Meta */}
        <div className="flex flex-wrap gap-4 text-xs text-gray-500 font-mono tracking-widest uppercase mb-4">
          <span className="flex items-center gap-1">
            <Calendar size={12} className="text-purple-400" />
            {new Date(blog.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
          <span className="flex items-center gap-1">
            <User size={12} className="text-cyan-400" />
            By {blog.author}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} className="text-pink-400" />
            {blog.readTime}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold font-outfit text-white leading-tight mb-8">
          {blog.title}
        </h1>

        {/* Cover image */}
        {blog.image && (
          <div className="w-full aspect-video rounded-3xl overflow-hidden bg-gray-900 border border-gray-900 mb-8 glow-purple">
            <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
          </div>
        )}

        {/* Article content */}
        <div className="prose prose-invert max-w-none text-gray-300 text-sm md:text-base leading-relaxed space-y-6 whitespace-pre-wrap">
          {blog.content}
        </div>

        {/* Tags */}
        {blog.tags && blog.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-12 border-t border-gray-900 mt-12">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-semibold px-3.5 py-1 bg-cyan-950/20 text-cyan-300 border border-cyan-500/10 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};
export default BlogDetail;
