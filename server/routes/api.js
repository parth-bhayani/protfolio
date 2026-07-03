import express from 'express';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import { protect } from '../middleware/auth.js';
import AdminUser from '../models/AdminUser.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Certificate from '../models/Certificate.js';
import Experience from '../models/Experience.js';
import Blog from '../models/Blog.js';
import Testimonial from '../models/Testimonial.js';
import ContactMessage from '../models/ContactMessage.js';

const router = express.Router();

// ==========================================
// AUTHENTICATION
// ==========================================
router.post('/auth/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await AdminUser.findOne({ username });
    if (user && (await user.comparePassword(password))) {
      const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET || 'fallback_secret',
        { expiresIn: '30d' }
      );
      res.json({
        token,
        admin: { username: user.username }
      });
    } else {
      res.status(401).json({ message: 'Invalid username or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/auth/verify', protect, (req, res) => {
  res.json({ valid: true, admin: { username: req.admin.username } });
});

// ==========================================
// PROJECTS CRUD
// ==========================================
router.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find({}).sort({ date: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/projects', protect, async (req, res) => {
  try {
    const project = new Project(req.body);
    const created = await project.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/projects/:id', protect, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (project) {
      Object.assign(project, req.body);
      const updated = await project.save();
      res.json(updated);
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/projects/:id', protect, async (req, res) => {
  try {
    const result = await Project.findByIdAndDelete(req.params.id);
    if (result) {
      res.json({ message: 'Project removed' });
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==========================================
// SKILLS CRUD
// ==========================================
router.get('/skills', async (req, res) => {
  try {
    const skills = await Skill.find({}).sort({ level: -1 });
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/skills', protect, async (req, res) => {
  try {
    const skill = new Skill(req.body);
    const created = await skill.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/skills/:id', protect, async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (skill) {
      res.json(skill);
    } else {
      res.status(404).json({ message: 'Skill not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/skills/:id', protect, async (req, res) => {
  try {
    const result = await Skill.findByIdAndDelete(req.params.id);
    if (result) {
      res.json({ message: 'Skill removed' });
    } else {
      res.status(404).json({ message: 'Skill not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==========================================
// CERTIFICATES CRUD
// ==========================================
router.get('/certificates', async (req, res) => {
  try {
    const certs = await Certificate.find({}).sort({ issueDate: -1 });
    res.json(certs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/certificates', protect, async (req, res) => {
  try {
    const cert = new Certificate(req.body);
    const created = await cert.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/certificates/:id', protect, async (req, res) => {
  try {
    const cert = await Certificate.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (cert) {
      res.json(cert);
    } else {
      res.status(404).json({ message: 'Certificate not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/certificates/:id', protect, async (req, res) => {
  try {
    const result = await Certificate.findByIdAndDelete(req.params.id);
    if (result) {
      res.json({ message: 'Certificate removed' });
    } else {
      res.status(404).json({ message: 'Certificate not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==========================================
// EXPERIENCES CRUD
// ==========================================
router.get('/experiences', async (req, res) => {
  try {
    const exps = await Experience.find({}).sort({ order: 1 });
    res.json(exps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/experiences', protect, async (req, res) => {
  try {
    const exp = new Experience(req.body);
    const created = await exp.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/experiences/:id', protect, async (req, res) => {
  try {
    const exp = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (exp) {
      res.json(exp);
    } else {
      res.status(404).json({ message: 'Experience not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/experiences/:id', protect, async (req, res) => {
  try {
    const result = await Experience.findByIdAndDelete(req.params.id);
    if (result) {
      res.json({ message: 'Experience removed' });
    } else {
      res.status(404).json({ message: 'Experience not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==========================================
// TESTIMONIALS CRUD
// ==========================================
router.get('/testimonials', async (req, res) => {
  try {
    const tests = await Testimonial.find({}).sort({ createdAt: -1 });
    res.json(tests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/testimonials', protect, async (req, res) => {
  try {
    const test = new Testimonial(req.body);
    const created = await test.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/testimonials/:id', protect, async (req, res) => {
  try {
    const test = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (test) {
      res.json(test);
    } else {
      res.status(404).json({ message: 'Testimonial not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/testimonials/:id', protect, async (req, res) => {
  try {
    const result = await Testimonial.findByIdAndDelete(req.params.id);
    if (result) {
      res.json({ message: 'Testimonial removed' });
    } else {
      res.status(404).json({ message: 'Testimonial not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==========================================
// BLOGS CRUD
// ==========================================
router.get('/blogs', async (req, res) => {
  try {
    // Admins can see draft blogs if they authenticate, but public only sees Published.
    // To simplify: public gets Published.
    const query = req.query.all === 'true' ? {} : { status: 'Published' };
    const blogs = await Blog.find(query).sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/blogs/:slug', async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    if (blog) {
      res.json(blog);
    } else {
      res.status(404).json({ message: 'Blog not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/blogs', protect, async (req, res) => {
  try {
    const blog = new Blog(req.body);
    const created = await blog.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/blogs/:id', protect, async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (blog) {
      res.json(blog);
    } else {
      res.status(404).json({ message: 'Blog not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/blogs/:id', protect, async (req, res) => {
  try {
    const result = await Blog.findByIdAndDelete(req.params.id);
    if (result) {
      res.json({ message: 'Blog removed' });
    } else {
      res.status(404).json({ message: 'Blog not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==========================================
// CONTACT MESSAGES & MAIL NOTIFICATIONS
// ==========================================
router.post('/contacts', async (req, res) => {
  const { name, email, subject, message } = req.body;
  try {
    const msg = new ContactMessage({ name, email, subject, message });
    const saved = await msg.save();

    // Trigger Nodemailer if environment variables are provided
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.RECEIVER_EMAIL || process.env.EMAIL_USER,
        subject: `New Portfolio Message: ${subject}`,
        text: `You have received a new contact message from your portfolio website:
        
Name: ${name}
Email: ${email}
Subject: ${subject}
Message:
${message}
`
      };

      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.error('Nodemailer Error:', error);
        } else {
          console.log('Email sent:', info.response);
        }
      });
    }

    res.status(201).json({ success: true, message: 'Message sent successfully!', data: saved });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/contacts', protect, async (req, res) => {
  try {
    const messages = await ContactMessage.find({}).sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/contacts/:id/read', protect, async (req, res) => {
  try {
    const msg = await ContactMessage.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true });
    if (msg) res.json(msg);
    else res.status(404).json({ message: 'Message not found' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/contacts/:id', protect, async (req, res) => {
  try {
    const result = await ContactMessage.findByIdAndDelete(req.params.id);
    if (result) {
      res.json({ message: 'Message removed' });
    } else {
      res.status(404).json({ message: 'Message not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==========================================
// ANALYTICS DASHBOARD
// ==========================================
router.get('/analytics', protect, async (req, res) => {
  try {
    const projectCount = await Project.countDocuments();
    const skillCount = await Skill.countDocuments();
    const certCount = await Certificate.countDocuments();
    const blogCount = await Blog.countDocuments();
    const messageCount = await ContactMessage.countDocuments();
    const unreadMessageCount = await ContactMessage.countDocuments({ isRead: false });

    // Mock visitor data and page view stats for modern dashboards
    const stats = {
      projectCount,
      skillCount,
      certCount,
      blogCount,
      messageCount,
      unreadMessageCount,
      pageViews: 1240, // Simulated total views
      visitors: 850,
      monthlyViews: [120, 180, 240, 290, 410, 1240] // Sparkline values
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
