import React, { useState, useEffect } from 'react';
import { useAuth, API_BASE_URL } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, FolderOpen, Award, BarChart3, Wrench, Briefcase, 
  MessageSquare, UserCircle, LogOut, Plus, Trash2, Edit3, Check, Mail, CheckCircle2 
} from 'lucide-react';
import { motion } from 'framer-motion';

export const AdminDashboard = () => {
  const { token, isAuthenticated, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('analytics');
  const [analytics, setAnalytics] = useState(null);

  // Collections state
  const [projects, setProjects] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [messages, setMessages] = useState([]);

  // Form states
  const [loading, setLoading] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editMode, setEditMode] = useState(false); // true if editing, false if creating
  const [selectedId, setSelectedId] = useState(null);

  // Unified form inputs
  const [projectForm, setProjectForm] = useState({
    title: '', description: '', technologies: '', features: '',
    images: '', githubUrl: '', liveDemoUrl: '', category: '', status: 'Published'
  });
  const [certForm, setCertForm] = useState({
    title: '', issuer: '', issueDate: '', credentialId: '', credentialUrl: '', image: ''
  });
  const [skillForm, setSkillForm] = useState({
    name: '', category: 'Frontend', level: 90, icon: ''
  });
  const [expForm, setExpForm] = useState({
    company: '', role: '', period: '', description: '', order: 0
  });
  const [testForm, setTestForm] = useState({
    name: '', role: '', message: '', avatar: ''
  });
  const [blogForm, setBlogForm] = useState({
    title: '', slug: '', content: '', image: '', tags: '', readTime: '5 min read', status: 'Published'
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  // Fetch data depending on active tab
  const fetchData = async () => {
    if (!token) return;
    try {
      if (activeTab === 'analytics') {
        const res = await fetch(`${API_BASE_URL}/analytics`, { headers: { Authorization: `Bearer ${token}` } });
        if (res.ok) setAnalytics(await res.json());
      } else if (activeTab === 'projects') {
        const res = await fetch(`${API_BASE_URL}/projects`);
        if (res.ok) setProjects(await res.json());
      } else if (activeTab === 'certificates') {
        const res = await fetch(`${API_BASE_URL}/certificates`);
        if (res.ok) setCertificates(await res.json());
      } else if (activeTab === 'skills') {
        const res = await fetch(`${API_BASE_URL}/skills`);
        if (res.ok) setSkills(await res.json());
      } else if (activeTab === 'experience') {
        const res = await fetch(`${API_BASE_URL}/experiences`);
        if (res.ok) setExperiences(await res.json());
      } else if (activeTab === 'testimonials') {
        const res = await fetch(`${API_BASE_URL}/testimonials`);
        if (res.ok) setTestimonials(await res.json());
      } else if (activeTab === 'blogs') {
        const res = await fetch(`${API_BASE_URL}/blogs?all=true`);
        if (res.ok) setBlogs(await res.json());
      } else if (activeTab === 'messages') {
        const res = await fetch(`${API_BASE_URL}/contacts`, { headers: { Authorization: `Bearer ${token}` } });
        if (res.ok) setMessages(await res.json());
      }
    } catch (err) {
      console.error(err);
      showToast('Error loading collection data.', 'error');
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab, token]);

  // ==========================================
  // DELETE CONTROLLERS
  // ==========================================
  const handleDelete = async (collection, id) => {
    if (!window.confirm('Are you sure you want to remove this record?')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/${collection}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        showToast('Record deleted successfully.', 'success');
        fetchData();
      } else {
        showToast('Failed to delete record.', 'error');
      }
    } catch (err) {
      showToast('Delete operation failed.', 'error');
    }
  };

  // ==========================================
  // MESSAGES INBOX ACTIONS
  // ==========================================
  const handleMarkRead = async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/contacts/${id}/read`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        showToast('Message marked as read.', 'success');
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // ==========================================
  // FORM EDIT SWITCHERS
  // ==========================================
  const startCreate = () => {
    setEditMode(false);
    setSelectedId(null);
    setEditorOpen(true);
    // Reset forms
    setProjectForm({ title: '', description: '', technologies: '', features: '', images: '', githubUrl: '', liveDemoUrl: '', category: '', status: 'Published' });
    setCertForm({ title: '', issuer: '', issueDate: '', credentialId: '', credentialUrl: '', image: '' });
    setSkillForm({ name: '', category: 'Frontend', level: 90, icon: '' });
    setExpForm({ company: '', role: '', period: '', description: '', order: 0 });
    setTestForm({ name: '', role: '', message: '', avatar: '' });
    setBlogForm({ title: '', slug: '', content: '', image: '', tags: '', readTime: '5 min read', status: 'Published' });
  };

  const startEdit = (item) => {
    setEditMode(true);
    setSelectedId(item._id);
    setEditorOpen(true);

    if (activeTab === 'projects') {
      setProjectForm({
        title: item.title,
        description: item.description,
        technologies: item.technologies.join(', '),
        features: item.features ? item.features.join(', ') : '',
        images: item.images.join(', '),
        githubUrl: item.githubUrl || '',
        liveDemoUrl: item.liveDemoUrl || '',
        category: item.category,
        status: item.status
      });
    } else if (activeTab === 'certificates') {
      setCertForm({
        title: item.title,
        issuer: item.issuer,
        issueDate: item.issueDate ? item.issueDate.substring(0, 10) : '',
        credentialId: item.credentialId || '',
        credentialUrl: item.credentialUrl || '',
        image: item.image || ''
      });
    } else if (activeTab === 'skills') {
      setSkillForm({
        name: item.name,
        category: item.category,
        level: item.level,
        icon: item.icon || ''
      });
    } else if (activeTab === 'experience') {
      setExpForm({
        company: item.company,
        role: item.role,
        period: item.period,
        description: item.description,
        order: item.order
      });
    } else if (activeTab === 'testimonials') {
      setTestForm({
        name: item.name,
        role: item.role,
        message: item.message,
        avatar: item.avatar || ''
      });
    } else if (activeTab === 'blogs') {
      setBlogForm({
        title: item.title,
        slug: item.slug,
        content: item.content,
        image: item.image || '',
        tags: item.tags ? item.tags.join(', ') : '',
        readTime: item.readTime || '5 min read',
        status: item.status
      });
    }
  };

  // ==========================================
  // UNIFIED FORM SUBMIT
  // ==========================================
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let payload = {};
    let endpoint = '';

    if (activeTab === 'projects') {
      payload = {
        ...projectForm,
        technologies: projectForm.technologies.split(',').map((t) => t.trim()).filter(Boolean),
        features: projectForm.features.split(',').map((f) => f.trim()).filter(Boolean),
        images: projectForm.images.split(',').map((img) => img.trim()).filter(Boolean)
      };
      endpoint = editMode ? `projects/${selectedId}` : 'projects';
    } else if (activeTab === 'certificates') {
      payload = certForm;
      endpoint = editMode ? `certificates/${selectedId}` : 'certificates';
    } else if (activeTab === 'skills') {
      payload = skillForm;
      endpoint = editMode ? `skills/${selectedId}` : 'skills';
    } else if (activeTab === 'experience') {
      payload = expForm;
      endpoint = editMode ? `experiences/${selectedId}` : 'experiences';
    } else if (activeTab === 'testimonials') {
      payload = testForm;
      endpoint = editMode ? `testimonials/${selectedId}` : 'testimonials';
    } else if (activeTab === 'blogs') {
      payload = {
        ...blogForm,
        tags: blogForm.tags.split(',').map((t) => t.trim()).filter(Boolean)
      };
      endpoint = editMode ? `blogs/${selectedId}` : 'blogs';
    }

    try {
      const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: editMode ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        showToast('Record saved successfully.', 'success');
        setEditorOpen(false);
        fetchData();
      } else {
        const errorData = await res.json();
        showToast(errorData.message || 'Operation failed.', 'error');
      }
    } catch (err) {
      showToast('Database server communication failure.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 bg-gray-950 text-white relative flex flex-col lg:flex-row">
      {/* Sidebar navigation */}
      <div className="w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-gray-900 p-6 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-gray-900">
            <span className="p-2 bg-purple-500/10 text-purple-400 rounded-xl">
              <UserCircle size={22} />
            </span>
            <div>
              <h4 className="text-sm font-bold font-outfit">Administrator</h4>
              <span className="text-[10px] text-gray-500 font-mono">Status: Connected</span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                activeTab === 'analytics' ? 'bg-purple-600/20 text-purple-300 border-l-2 border-purple-500' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <BarChart3 size={16} /> Analytics
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                activeTab === 'projects' ? 'bg-purple-600/20 text-purple-300 border-l-2 border-purple-500' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <FolderOpen size={16} /> Projects
            </button>
            <button
              onClick={() => setActiveTab('skills')}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                activeTab === 'skills' ? 'bg-purple-600/20 text-purple-300 border-l-2 border-purple-500' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Wrench size={16} /> Skills
            </button>
            <button
              onClick={() => setActiveTab('experience')}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                activeTab === 'experience' ? 'bg-purple-600/20 text-purple-300 border-l-2 border-purple-500' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Briefcase size={16} /> Experience
            </button>
            <button
              onClick={() => setActiveTab('certificates')}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                activeTab === 'certificates' ? 'bg-purple-600/20 text-purple-300 border-l-2 border-purple-500' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Award size={16} /> Certificates
            </button>
            <button
              onClick={() => setActiveTab('testimonials')}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                activeTab === 'testimonials' ? 'bg-purple-600/20 text-purple-300 border-l-2 border-purple-500' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <MessageSquare size={16} /> Testimonials
            </button>
            <button
              onClick={() => setActiveTab('blogs')}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                activeTab === 'blogs' ? 'bg-purple-600/20 text-purple-300 border-l-2 border-purple-500' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <LayoutDashboard size={16} /> Blogs
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                activeTab === 'messages' ? 'bg-purple-600/20 text-purple-300 border-l-2 border-purple-500' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Mail size={16} /> Messages
            </button>
          </div>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-left text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all mt-auto"
        >
          <LogOut size={16} /> Sign Out
        </button>
      </div>

      {/* Main panel view */}
      <div className="flex-1 p-6 md:p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          {/* Header controls */}
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-900">
            <h1 className="text-xl md:text-2xl font-bold font-outfit uppercase tracking-wide">
              {activeTab} Management
            </h1>
            
            {activeTab !== 'analytics' && activeTab !== 'messages' && (
              <button
                onClick={startCreate}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1.5 shadow"
              >
                <Plus size={14} /> Add Record
              </button>
            )}
          </div>

          {/* ==========================================
              ANALYTICS TAB
              ========================================== */}
          {activeTab === 'analytics' && analytics && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-5 glassmorphism rounded-2xl border border-gray-900">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 block">Projects</span>
                  <span className="text-2xl font-bold font-outfit text-white mt-1 block">{analytics.projectCount}</span>
                </div>
                <div className="p-5 glassmorphism rounded-2xl border border-gray-900">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 block">Skills</span>
                  <span className="text-2xl font-bold font-outfit text-white mt-1 block">{analytics.skillCount}</span>
                </div>
                <div className="p-5 glassmorphism rounded-2xl border border-gray-900">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 block">Messages</span>
                  <span className="text-2xl font-bold font-outfit text-white mt-1 block">{analytics.messageCount}</span>
                </div>
                <div className="p-5 glassmorphism rounded-2xl border border-gray-900">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 block">Unread</span>
                  <span className="text-2xl font-bold font-outfit text-cyan-400 mt-1 block">{analytics.unreadMessageCount}</span>
                </div>
              </div>

              {/* simulated graphic summary */}
              <div className="p-6 glassmorphism rounded-3xl border border-gray-900">
                <h3 className="text-sm font-bold font-outfit text-white mb-4">Visitor Engagement Analytics</h3>
                <div className="h-48 flex items-end gap-2.5 pt-6 border-b border-gray-800">
                  {analytics.monthlyViews.map((views, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                      <div 
                        className="w-full bg-gradient-to-t from-purple-600 to-cyan-500 rounded-t-lg transition-all" 
                        style={{ height: `${Math.min(views / 6, 160)}px` }} 
                      />
                      <span className="text-[9px] font-mono text-gray-500">M {idx + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==========================================
              PROJECTS CRUD TABLE
              ========================================== */}
          {activeTab === 'projects' && (
            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj._id} className="p-5 glassmorphism border border-gray-900 rounded-2xl flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-bold font-outfit text-white">{proj.title}</h3>
                    <span className="text-[10px] font-semibold text-purple-400 uppercase mt-1 block">{proj.category} - {proj.status}</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(proj)} className="p-2 rounded-lg bg-white/5 hover:bg-purple-500/20 text-purple-400 hover:text-purple-300 transition-colors">
                      <Edit3 size={14} />
                    </button>
                    <button onClick={() => handleDelete('projects', proj._id)} className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ==========================================
              SKILLS CRUD TABLE
              ========================================== */}
          {activeTab === 'skills' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skills.map((skill) => (
                <div key={skill._id} className="p-4 glassmorphism border border-gray-900 rounded-xl flex justify-between items-center">
                  <div>
                    <h4 className="text-xs font-bold text-white font-outfit">{skill.name}</h4>
                    <span className="text-[9px] text-cyan-400 font-semibold uppercase mt-0.5 block">{skill.category} ({skill.level}%)</span>
                  </div>
                  <div className="flex gap-1.5">
                    <button onClick={() => startEdit(skill)} className="p-1.5 rounded-md bg-white/5 hover:bg-purple-500/20 text-purple-400 transition-colors">
                      <Edit3 size={12} />
                    </button>
                    <button onClick={() => handleDelete('skills', skill._id)} className="p-1.5 rounded-md bg-white/5 hover:bg-red-500/20 text-red-400 transition-colors">
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ==========================================
              EXPERIENCES CRUD TABLE
              ========================================== */}
          {activeTab === 'experience' && (
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp._id} className="p-5 glassmorphism border border-gray-900 rounded-2xl flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-white">{exp.role}</h3>
                    <h4 className="text-xs text-purple-400 mt-0.5">{exp.company} ({exp.period})</h4>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(exp)} className="p-2 rounded-lg bg-white/5 hover:bg-purple-500/20 text-purple-400 transition-colors">
                      <Edit3 size={14} />
                    </button>
                    <button onClick={() => handleDelete('experiences', exp._id)} className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-red-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ==========================================
              CERTIFICATES CRUD TABLE
              ========================================== */}
          {activeTab === 'certificates' && (
            <div className="space-y-4">
              {certificates.map((cert) => (
                <div key={cert._id} className="p-5 glassmorphism border border-gray-900 rounded-2xl flex justify-between items-center">
                  <div>
                    <h3 className="text-sm font-bold text-white">{cert.title}</h3>
                    <h4 className="text-xs text-cyan-400 mt-0.5">{cert.issuer}</h4>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(cert)} className="p-2 rounded-lg bg-white/5 hover:bg-purple-500/20 text-purple-400 transition-colors">
                      <Edit3 size={14} />
                    </button>
                    <button onClick={() => handleDelete('certificates', cert._id)} className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-red-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ==========================================
              TESTIMONIALS CRUD TABLE
              ========================================== */}
          {activeTab === 'testimonials' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {testimonials.map((test) => (
                <div key={test._id} className="p-5 glassmorphism border border-gray-900 rounded-2xl flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-white">{test.name}</h3>
                    <h4 className="text-xs text-purple-400 mt-0.5">{test.role}</h4>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(test)} className="p-2 rounded-lg bg-white/5 hover:bg-purple-500/20 text-purple-400 transition-colors">
                      <Edit3 size={14} />
                    </button>
                    <button onClick={() => handleDelete('testimonials', test._id)} className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-red-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ==========================================
              BLOGS CRUD TABLE
              ========================================== */}
          {activeTab === 'blogs' && (
            <div className="space-y-4">
              {blogs.map((blog) => (
                <div key={blog._id} className="p-5 glassmorphism border border-gray-900 rounded-2xl flex justify-between items-center">
                  <div>
                    <h3 className="text-sm font-bold text-white">{blog.title}</h3>
                    <span className="text-[10px] font-semibold text-cyan-400 uppercase mt-0.5 block">{blog.status} - {blog.readTime}</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(blog)} className="p-2 rounded-lg bg-white/5 hover:bg-purple-500/20 text-purple-400 transition-colors">
                      <Edit3 size={14} />
                    </button>
                    <button onClick={() => handleDelete('blogs', blog._id)} className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-red-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ==========================================
              CONTACT MESSAGES INBOX VIEW
              ========================================== */}
          {activeTab === 'messages' && (
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg._id} className={`p-6 glassmorphism border rounded-2xl flex flex-col justify-between gap-4 ${msg.isRead ? 'border-gray-900' : 'border-purple-500/30'}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white">{msg.name}</h4>
                        {!msg.isRead && <span className="text-[9px] font-bold px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/20">New</span>}
                      </div>
                      <span className="text-xs text-gray-500 block mt-0.5">{msg.email}</span>
                    </div>
                    <div className="flex gap-1.5">
                      {!msg.isRead && (
                        <button onClick={() => handleMarkRead(msg._id)} className="p-2 rounded-lg bg-white/5 hover:bg-purple-500/20 text-purple-400 hover:text-purple-300 transition-colors">
                          <CheckCircle2 size={14} />
                        </button>
                      )}
                      <button onClick={() => handleDelete('contacts', msg._id)} className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-purple-300 mb-1">{msg.subject}</h5>
                    <p className="text-xs text-gray-400 leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Editor Modal for adding/editing records */}
      {editorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/80 backdrop-blur-md overflow-y-auto">
          <div className="bg-gray-950 border border-gray-900 rounded-3xl p-6 md:p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto relative">
            <h3 className="text-base font-bold font-outfit text-white mb-6 uppercase tracking-wider">
              {editMode ? 'Edit' : 'Create New'} {activeTab}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              {/* ==========================================
                  PROJECT FORM INPUTS
                  ========================================== */}
              {activeTab === 'projects' && (
                <>
                  <input type="text" placeholder="Title" value={projectForm.title} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <textarea placeholder="Description" rows={3} value={projectForm.description} onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <input type="text" placeholder="Technologies (comma separated)" value={projectForm.technologies} onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" />
                  <input type="text" placeholder="Features (comma separated)" value={projectForm.features} onChange={(e) => setProjectForm({ ...projectForm, features: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" />
                  <input type="text" placeholder="Images (comma separated URLs)" value={projectForm.images} onChange={(e) => setProjectForm({ ...projectForm, images: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" />
                  <input type="text" placeholder="GitHub URL" value={projectForm.githubUrl} onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" />
                  <input type="text" placeholder="Live Demo URL" value={projectForm.liveDemoUrl} onChange={(e) => setProjectForm({ ...projectForm, liveDemoUrl: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" />
                  <input type="text" placeholder="Category" value={projectForm.category} onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <select value={projectForm.status} onChange={(e) => setProjectForm({ ...projectForm, status: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none">
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </>
              )}

              {/* ==========================================
                  SKILLS FORM INPUTS
                  ========================================== */}
              {activeTab === 'skills' && (
                <>
                  <input type="text" placeholder="Skill Name" value={skillForm.name} onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <select value={skillForm.category} onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none">
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Database">Database</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Tools">Tools</option>
                  </select>
                  <input type="number" placeholder="Proficiency (0-100)" min="0" max="100" value={skillForm.level} onChange={(e) => setSkillForm({ ...skillForm, level: Number(e.target.value) })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <input type="text" placeholder="Icon Class (e.g. ReactIcon)" value={skillForm.icon} onChange={(e) => setSkillForm({ ...skillForm, icon: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" />
                </>
              )}

              {/* ==========================================
                  EXPERIENCE FORM INPUTS
                  ========================================== */}
              {activeTab === 'experience' && (
                <>
                  <input type="text" placeholder="Company" value={expForm.company} onChange={(e) => setExpForm({ ...expForm, company: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <input type="text" placeholder="Role / Position" value={expForm.role} onChange={(e) => setExpForm({ ...expForm, role: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <input type="text" placeholder="Period (e.g., Jan 2024 - Present)" value={expForm.period} onChange={(e) => setExpForm({ ...expForm, period: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <textarea placeholder="Achievements / Role Description" rows={4} value={expForm.description} onChange={(e) => setExpForm({ ...expForm, description: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <input type="number" placeholder="Sort Order (0, 1, 2...)" value={expForm.order} onChange={(e) => setExpForm({ ...expForm, order: Number(e.target.value) })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" />
                </>
              )}

              {/* ==========================================
                  CERTIFICATES FORM INPUTS
                  ========================================== */}
              {activeTab === 'certificates' && (
                <>
                  <input type="text" placeholder="Certificate Title" value={certForm.title} onChange={(e) => setCertForm({ ...certForm, title: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <input type="text" placeholder="Issuer" value={certForm.issuer} onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <input type="date" placeholder="Issue Date" value={certForm.issueDate} onChange={(e) => setCertForm({ ...certForm, issueDate: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <input type="text" placeholder="Credential ID" value={certForm.credentialId} onChange={(e) => setCertForm({ ...certForm, credentialId: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" />
                  <input type="text" placeholder="Credential URL" value={certForm.credentialUrl} onChange={(e) => setCertForm({ ...certForm, credentialUrl: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" />
                  <input type="text" placeholder="Image URL (optional)" value={certForm.image} onChange={(e) => setCertForm({ ...certForm, image: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" />
                </>
              )}

              {/* ==========================================
                  TESTIMONIALS FORM INPUTS
                  ========================================== */}
              {activeTab === 'testimonials' && (
                <>
                  <input type="text" placeholder="Name" value={testForm.name} onChange={(e) => setTestForm({ ...testForm, name: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <input type="text" placeholder="Role / Position" value={testForm.role} onChange={(e) => setTestForm({ ...testForm, role: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <textarea placeholder="Client Recommendation Message" rows={4} value={testForm.message} onChange={(e) => setTestForm({ ...testForm, message: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <input type="text" placeholder="Avatar URL" value={testForm.avatar} onChange={(e) => setTestForm({ ...testForm, avatar: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" />
                </>
              )}

              {/* ==========================================
                  BLOGS FORM INPUTS
                  ========================================== */}
              {activeTab === 'blogs' && (
                <>
                  <input type="text" placeholder="Title" value={blogForm.title} onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <input type="text" placeholder="Slug (e.g., dynamic-react-transitions)" value={blogForm.slug} onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <textarea placeholder="Markdown / Article Content" rows={6} value={blogForm.content} onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })} className="w-full px-4 py-3 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" required />
                  <input type="text" placeholder="Tags (comma separated)" value={blogForm.tags} onChange={(e) => setBlogForm({ ...blogForm, tags: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" />
                  <input type="text" placeholder="Read Time (e.g. 5 min read)" value={blogForm.readTime} onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" />
                  <input type="text" placeholder="Cover Image URL" value={blogForm.image} onChange={(e) => setBlogForm({ ...blogForm, image: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none" />
                  <select value={blogForm.status} onChange={(e) => setBlogForm({ ...blogForm, status: e.target.value })} className="w-full px-4 py-2.5 bg-gray-900 text-xs text-white border border-gray-800 rounded-xl focus:border-purple-500 focus:outline-none">
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </>
              )}

              {/* Form Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all"
                >
                  {loading ? 'Saving...' : 'Save Record'}
                </button>
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="flex-1 py-3 rounded-xl border border-gray-800 hover:bg-white/5 text-gray-400 hover:text-white text-xs font-bold transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default AdminDashboard;
