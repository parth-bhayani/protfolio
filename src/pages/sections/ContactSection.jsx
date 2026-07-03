import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { API_BASE_URL } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Mail, MessageSquare, Send, CheckCircle2, User, FileQuestion, Phone } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ContactSection = () => {
  const { t } = useLanguage();
  const { showToast } = useToast();
  
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      showToast('Please fill out all contact fields.', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        showToast(t('contactSuccess'), 'success');
        
        // Trigger premium confetti burst
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#a855f7', '#06b6d4', '#ec4899']
        });
      } else {
        showToast(t('contactError'), 'error');
      }
    } catch (error) {
      console.error(error);
      showToast('Could not reach backend API server.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-outfit text-white mb-3"
          >
            {t('contactTitle')}
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto">{t('contactSub')}</p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Quick contact information hooks */}
          <div className="md:col-span-5 space-y-6">
            <div className="p-6 glassmorphism rounded-2xl border border-gray-900 flex items-start gap-4">
              <span className="p-3 bg-purple-500/10 text-purple-400 rounded-xl">
                <Mail size={20} />
              </span>
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Email</h4>
                <a href="mailto:parthbhayani72@gmail.com" className="text-sm font-semibold text-white hover:text-purple-400 mt-1 block">
                  parthbhayani72@gmail.com
                </a>
              </div>
            </div>

            <div className="p-6 glassmorphism rounded-2xl border border-gray-900 flex items-start gap-4">
              <span className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
                <Phone size={20} />
              </span>
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Phone</h4>
                <a href="tel:9313460023" className="text-sm font-semibold text-white hover:text-cyan-400 mt-1 block">
                  +91 9313460023
                </a>
              </div>
            </div>

            <div className="p-6 glassmorphism rounded-2xl border border-gray-900 flex items-start gap-4">
              <span className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
                <MessageSquare size={20} />
              </span>
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Social Channels</h4>
                <span className="text-xs text-gray-400 mt-1 block">LinkedIn: https://www.linkedin.com/in/parth-bhayani-277b3121a/</span>
                <span className="text-xs text-gray-400 block">GitHub: https://https://github.com/parth-bhayani/</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-7">
            <div className="p-6 md:p-8 glassmorphism rounded-2xl border border-gray-900 relative">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 flex flex-col items-center justify-center"
                >
                  <CheckCircle2 className="text-purple-400 mb-4" size={56} />
                  <h3 className="text-lg font-bold text-white font-outfit mb-2">Message Dispatched!</h3>
                  <p className="text-xs text-gray-400 max-w-xs leading-relaxed mb-6">
                    {t('contactSuccess')}
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-5 py-2.5 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white transition-all text-xs font-semibold"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name Input */}
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500 pointer-events-none">
                      <User size={16} />
                    </span>
                    <input
                      type="text"
                      name="name"
                      placeholder={t('contactName')}
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2.5 bg-gray-900/60 border border-gray-800 focus:border-purple-500 focus:outline-none rounded-xl text-xs text-white transition-all font-outfit placeholder-gray-500"
                      required
                    />
                  </div>

                  {/* Email Input */}
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500 pointer-events-none">
                      <Mail size={16} />
                    </span>
                    <input
                      type="email"
                      name="email"
                      placeholder={t('contactEmail')}
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2.5 bg-gray-900/60 border border-gray-800 focus:border-purple-500 focus:outline-none rounded-xl text-xs text-white transition-all font-outfit placeholder-gray-500"
                      required
                    />
                  </div>

                  {/* Subject Input */}
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500 pointer-events-none">
                      <FileQuestion size={16} />
                    </span>
                    <input
                      type="text"
                      name="subject"
                      placeholder={t('contactSubject')}
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2.5 bg-gray-900/60 border border-gray-800 focus:border-purple-500 focus:outline-none rounded-xl text-xs text-white transition-all font-outfit placeholder-gray-500"
                      required
                    />
                  </div>

                  {/* Message Input */}
                  <div>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder={t('contactMessage')}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-900/60 border border-gray-800 focus:border-purple-500 focus:outline-none rounded-xl text-xs text-white transition-all font-outfit placeholder-gray-500 resize-none"
                      required
                    />
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-xs font-bold transition-all flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      t('contactSending')
                    ) : (
                      <>
                        <Send size={14} />
                        {t('contactSubmit')}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
