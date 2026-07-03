import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Globe, LogOut, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const { locale, toggleLanguage, t } = useLanguage();
  const { isAuthenticated, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent('close-modals'));
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navItems = [
    { label: t('navHome'), id: 'home' },
    { label: t('navAbout'), id: 'about' },
    { label: t('navSkills'), id: 'skills' },
    { label: t('navServices'), id: 'services' },
    { label: t('navProjects'), id: 'projects' },
    { label: t('navExperience'), id: 'experience' },
    { label: t('navCertificates'), id: 'certificates' },
    { label: t('navTestimonials'), id: 'testimonials' },
    { label: t('navBlog'), id: 'blog' },
    { label: t('navContact'), id: 'contact' }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[60] transition-all duration-300 ${
        scrolled
          ? 'glassmorphism py-4 border-b border-purple-500/10'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => handleNavClick('home')}
          className="text-2xl font-bold tracking-wider text-gradient font-outfit"
        >
          PORTFOLIO.
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-sm font-medium hover:text-purple-400 transition-colors text-gray-300 dark:text-gray-300 hover:scale-105 transform duration-150"
            >
              {item.label}
            </button>
          ))}

          <span className="w-px h-5 bg-gray-700/60" />

          {/* Quick Actions */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-full hover:bg-white/5 transition-colors text-cyan-400"
              title="Switch Language"
            >
              <Globe size={18} />
              <span className="text-xs ml-1 font-semibold uppercase">{locale}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-white/5 transition-colors text-purple-400"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Admin Console / Logout */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-2">
                <Link
                  to="/admin"
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-purple-600/30 text-purple-300 border border-purple-500/20 flex items-center gap-1.5"
                >
                  <ShieldAlert size={14} /> Console
                </Link>
                <button
                  onClick={logout}
                  className="p-2 rounded-full hover:bg-red-500/10 text-red-400 transition-colors"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-xs font-medium px-4 py-2 rounded-full border border-gray-700 hover:border-purple-500 hover:text-purple-400 transition-all text-gray-300"
              >
                {t('navAdmin')}
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center space-x-3 lg:hidden">
          <button
            onClick={toggleLanguage}
            className="p-2 text-cyan-400 flex items-center"
          >
            <Globe size={18} />
            <span className="text-xs ml-1 uppercase">{locale}</span>
          </button>

          <button onClick={toggleTheme} className="p-2 text-purple-400">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-gray-300 hover:text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glassmorphism border-b border-purple-500/10 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="text-left py-2 text-gray-300 hover:text-purple-400 font-medium"
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-4 border-t border-gray-800 flex justify-between items-center">
                {isAuthenticated ? (
                  <div className="flex items-center gap-3 w-full justify-between">
                    <Link
                      to="/admin"
                      onClick={() => setIsOpen(false)}
                      className="text-xs font-semibold px-4 py-2 rounded-full bg-purple-600/30 text-purple-300 border border-purple-500/20"
                    >
                      Admin Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}
                      className="flex items-center gap-1.5 text-red-400 text-sm"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="text-sm text-gray-300 hover:text-purple-400 font-medium"
                  >
                    {t('navAdmin')} Login
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
