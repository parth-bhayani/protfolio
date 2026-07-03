import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { useFetch } from '../../hooks/useFetch';
import { API_BASE_URL } from '../../context/AuthContext';
import { Search, ExternalLink, X, Calendar, Activity, Tag, ChevronLeft, ChevronRight } from 'lucide-react';
import { SkeletonLoader } from '../../components/SkeletonLoader';

export const ProjectsSection = () => {
  const { t } = useLanguage();
  const { data: projects, loading } = useFetch(`${API_BASE_URL}/projects`);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    const handleClose = () => setSelectedProject(null);
    window.addEventListener('close-modals', handleClose);
    return () => window.removeEventListener('close-modals', handleClose);
  }, []);

  // Derive categories dynamically from loaded projects
  const categories = projects
    ? ['All', ...new Set(projects.map((p) => p.category))]
    : ['All'];

  // Filter projects by status, category, and search term
  const publishedProjects = projects
    ? projects.filter((p) => p.status === 'Published')
    : [];

  const filteredProjects = publishedProjects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory =
      selectedCategory === 'All' || project.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const openProjectModal = (proj) => {
    setSelectedProject(proj);
    setActiveImageIdx(0);
  };

  const nextImage = () => {
    if (selectedProject?.images?.length) {
      setActiveImageIdx((prev) => (prev + 1) % selectedProject.images.length);
    }
  };

  const prevImage = () => {
    if (selectedProject?.images?.length) {
      setActiveImageIdx((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
    }
  };

  return (
    <section id="projects" className="py-24 px-6 bg-gray-950/20 relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-outfit text-white mb-3"
          >
            {t('projectsTitle')}
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto">{t('projectsSub')}</p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12">
          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500 pointer-events-none">
              <Search size={18} />
            </span>
            <input
              type="text"
              placeholder={t('projectSearchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-900/60 border border-gray-800 focus:border-purple-500 focus:outline-none rounded-xl text-sm text-white transition-all font-outfit placeholder-gray-500"
            />
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all ${
                  selectedCategory === cat
                    ? 'bg-purple-600/25 border-purple-500 text-purple-300'
                    : 'bg-white/5 border-transparent text-gray-400 hover:text-white'
                }`}
              >
                {cat === 'All' ? t('projectFilterAll') : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        {loading ? (
          <SkeletonLoader type="card" count={3} />
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -6 }}
                  className="glassmorphism rounded-2xl border border-gray-900 overflow-hidden cursor-pointer group flex flex-col h-full"
                  onClick={() => openProjectModal(project)}
                >
                  {/* Card Thumbnail */}
                  <div className="relative aspect-video overflow-hidden bg-gray-900 border-b border-gray-900">
                    <img
                      src={project.images[0] || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80'}
                      alt={project.title}
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-60" />
                    <span className="absolute bottom-3 left-3 text-[10px] uppercase font-mono tracking-widest font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      {project.category}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="text-base font-bold font-outfit text-white mb-2 line-clamp-1 group-hover:text-purple-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed mb-4">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech List */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span key={tech} className="text-[10px] font-medium px-2 py-0.5 bg-cyan-950/20 text-cyan-300 border border-cyan-500/10 rounded">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-[10px] font-medium px-2 py-0.5 bg-gray-900 text-gray-500 rounded">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div 
            onMouseDown={() => {
              console.log("Overlay pressed via onMouseDown!");
              setSelectedProject(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/80 backdrop-blur-md overflow-y-auto"
          >
            <motion.div
              onMouseDown={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-gray-950 border border-gray-900 rounded-3xl overflow-hidden max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl relative"
            >

              <div className="overflow-y-auto flex-1 p-6 md:p-8">
                {/* Images Carousel */}
                {selectedProject.images && selectedProject.images.length > 0 && (
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-900 mb-6 border border-white/5 group">
                    <img
                      src={selectedProject.images[activeImageIdx]}
                      alt="Carousel Slide"
                      className="w-full h-full object-cover transition-all duration-300"
                    />

                    {selectedProject.images.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-white/10 text-white transition-colors"
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-white/10 text-white transition-colors"
                        >
                          <ChevronRight size={18} />
                        </button>
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                          {selectedProject.images.map((_, i) => (
                            <span
                              key={i}
                              className={`w-1.5 h-1.5 rounded-full transition-all ${
                                i === activeImageIdx ? 'bg-purple-500 w-4' : 'bg-white/40'
                              }`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-bold font-outfit text-white mb-2">
                  {selectedProject.title}
                </h3>
                <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                {/* Tech tags */}
                <div className="mb-6">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest block mb-2">Technologies Used</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech} className="text-xs font-semibold px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-300 rounded-full flex items-center gap-1.5">
                        <Tag size={12} className="text-purple-400" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                {selectedProject.features && selectedProject.features.length > 0 && (
                  <div className="mb-6">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest block mb-2">{t('projectFeatures')}</span>
                    <ul className="space-y-2 text-xs md:text-sm text-gray-300">
                      {selectedProject.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Meta details (Category, Status, Date) */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-900 mb-8">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500 block">Category</span>
                    <span className="text-xs font-bold text-gray-300 mt-1 block">{selectedProject.category}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500 block">{t('projectStatus')}</span>
                    <span className="text-xs font-bold text-emerald-400 mt-1 flex items-center gap-1.5">
                      <Activity size={12} />
                      {selectedProject.status}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500 block">{t('projectDate')}</span>
                    <span className="text-xs font-bold text-gray-300 mt-1 flex items-center gap-1.5">
                      <Calendar size={12} />
                      {new Date(selectedProject.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  {selectedProject.liveDemoUrl && (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs md:text-sm font-semibold transition-colors"
                    >
                      <ExternalLink size={16} />
                      {t('projectDemoLink')}
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-800 hover:border-cyan-500 text-gray-300 hover:text-cyan-400 text-xs md:text-sm font-semibold transition-colors"
                    >
                      <svg className="w-4 h-4 fill-current animate-pulse" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577v-2.234c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.22.694.825.576C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
                      </svg>
                      {t('projectCodeLink')}
                    </a>
                  )}
                </div>
              </div>

              {/* Close icon */}
              <button
                onMouseDown={(e) => {
                  console.log("Close button pressed via onMouseDown!");
                  e.stopPropagation();
                  setSelectedProject(null);
                }}
                className="absolute top-6 right-6 md:top-8 md:right-8 p-2 rounded-full bg-black/50 hover:bg-white/15 text-gray-300 hover:text-white transition-colors z-[100] border border-white/10 pointer-events-auto"
              >
                <X size={20} />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
