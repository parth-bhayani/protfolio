import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import AdminUser from './models/AdminUser.js';
import Skill from './models/Skill.js';
import Project from './models/Project.js';
import Experience from './models/Experience.js';
import Certificate from './models/Certificate.js';
import Testimonial from './models/Testimonial.js';
import Blog from './models/Blog.js';

dotenv.config();

const sampleSkills = [
  { name: 'React.js', category: 'Frontend', level: 95, icon: 'ReactIcon' },
  { name: 'JavaScript', category: 'Frontend', level: 90, icon: 'JsIcon' },
  { name: 'HTML', category: 'Frontend', level: 95, icon: 'HtmlIcon' },
  { name: 'CSS', category: 'Frontend', level: 90, icon: 'CssIcon' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 95, icon: 'TailwindIcon' },
  { name: 'Bootstrap', category: 'Frontend', level: 80, icon: 'BootstrapIcon' },
  { name: 'Node.js', category: 'Backend', level: 88, icon: 'NodeIcon' },
  { name: 'Express.js', category: 'Backend', level: 85, icon: 'ExpressIcon' },
  { name: 'MongoDB', category: 'Database', level: 85, icon: 'MongoIcon' },
  { name: 'Firebase', category: 'Database', level: 80, icon: 'FirebaseIcon' },
  { name: 'Git & GitHub', category: 'Tools', level: 90, icon: 'GitIcon' },
  { name: 'REST APIs', category: 'Backend', level: 92, icon: 'ApiIcon' }
];

const sampleExperiences = [
  {
    company: 'InnovateTech Solutions',
    role: 'Senior Full Stack Developer',
    period: '2024 - Present',
    description: 'Lead developer for high-traffic SaaS products. Mentored junior staff, architected clean REST APIs with Node.js/MongoDB, and implemented modern React UI systems with state-of-the-art animations.',
    order: 1
  },
  {
    company: 'ByteLabs Studio',
    role: 'Frontend Developer',
    period: '2022 - 2024',
    description: 'Designed premium interfaces using React.js and Tailwind CSS. Implemented smooth interactive components, responsive dashboard components, and integrated third-party analytical APIs.',
    order: 2
  }
];

const sampleCertificates = [
  {
    title: 'Full Stack Web Development Professional',
    issuer: 'Google Career Certifications',
    issueDate: new Date('2024-03-15'),
    credentialId: 'G-FULL-STACK-98213',
    credentialUrl: 'https://credentials.google.com/verify',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80'
  },
  {
    title: 'Advanced React and State Management',
    issuer: 'Meta / Coursera',
    issueDate: new Date('2023-08-10'),
    credentialId: 'META-REACT-7729',
    credentialUrl: 'https://coursera.org/verify',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80'
  }
];

const sampleTestimonials = [
  {
    name: 'Amit Patel',
    role: 'Senior Full Stack Developer',
    message: 'Parth consistently delivers clean, responsive, and well-structured web applications. He demonstrates strong React.js and MERN stack skills and pays close attention to user experience and code quality.',
    avatar: 'https://i.pravatar.cc/150?img=12'
  },
  {
    name: 'Priya Shah',
    role: 'UI/UX Designer',
    message: 'Working with Parth was a smooth experience. He translated design concepts into responsive React components with great attention to detail and delivered work on time.',
    avatar: 'https://i.pravatar.cc/150?img=25'
  },
  {
    name: 'Rahul Mehta',
    role: 'Frontend Developer',
    message: 'Parth is a reliable developer with strong problem-solving skills. His React.js development and communication made collaboration efficient and productive.',
    avatar: 'https://i.pravatar.cc/150?img=33'
  }
];

const sampleBlogs = [
  {
    title: 'Mastering Framer Motion in React Apps',
    slug: 'mastering-framer-motion-react',
    content: `Framer Motion is a powerful library that makes creating premium animations in React simple. In this guide, we explore:
    
1. Layout animations
2. Shared element transitions
3. Staggered menu item entrances

Adding micro-animations builds a premium, engaging feel for users.`,
    tags: ['React', 'Framer Motion', 'Animations'],
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    status: 'Published'
  },
  {
    title: 'A Deep Dive into Tailwind CSS v4',
    slug: 'deep-dive-tailwind-css-v4',
    content: `Tailwind CSS v4 brings huge performance gains and a revised configuration engine directly integrated in CSS.
    
No more bulky configuration JS files! Now you can configure themes, custom fonts, and colors directly inside index.css using standard @theme directives.`,
    tags: ['Tailwind CSS', 'CSS', 'Web Development'],
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
    status: 'Published'
  }
];

const sampleProjects = [
  {
    title: 'West-side-clone',
    description: 'A premium Westside e-commerce clone featuring fully responsive shopping category layouts, cart management, and seamless product catalog navigation.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    features: ['Product catalog rendering', 'Interactive shopping cart management', 'User authorization middleware', 'Responsive layout styles'],
    images: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80'
    ],
    githubUrl: 'https://github.com/parth-bhayani/West-side-clone',
    liveDemoUrl: 'https://github.com/parth-bhayani/West-side-clone',
    category: 'MERN Stack Development',
    status: 'Published',
    date: new Date()
  },
  {
    title: 'JobTrackerAI',
    description: 'An AI-powered job application tracker that simplifies tracking job posts, deadlines, interview status, and resume customization.',
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'OpenAI API'],
    features: ['AI interview question suggestions', 'Application status dashboard', 'PDF Resume parsing', 'Analytics panel'],
    images: [
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80'
    ],
    githubUrl: 'https://github.com/parth-bhayani/JobTrackerAI',
    liveDemoUrl: 'https://github.com/parth-bhayani/JobTrackerAI',
    category: 'React Development',
    status: 'Published',
    date: new Date()
  },
  {
    title: 'Resideo',
    description: 'A premium real estate listings platform where agents can publish properties, and customers can explore listings and make inquiries.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    features: ['Property list upload panel', 'Agent directory & profile pages', 'Interactive customer inquiry forms', 'Glassmorphic search filters'],
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'
    ],
    githubUrl: 'https://github.com/parth-bhayani/Resideo',
    liveDemoUrl: 'https://github.com/parth-bhayani/Resideo',
    category: 'MERN Stack Development',
    status: 'Published',
    date: new Date()
  },
  {
    title: 'Qx-Shooz',
    description: 'A clean, modern online footwear boutique application offering responsive category views, shopping cart integrations, and product details.',
    technologies: ['React.js', 'Tailwind CSS', 'Vite', 'Framer Motion'],
    features: ['Micro-animations on hover', 'Interactive shopping cart drawer', 'High-fidelity product views', 'Vibrant styling cues'],
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'
    ],
    githubUrl: 'https://github.com/parth-bhayani/Qx-Shooz',
    liveDemoUrl: 'https://github.com/parth-bhayani/Qx-Shooz',
    category: 'React Development',
    status: 'Published',
    date: new Date()
  },
  {
    title: 'flight-booking-system',
    description: 'A comprehensive flight ticket reservation platform featuring secure flight booking, seat selection, and user booking histories.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    features: ['Flight search criteria binding', 'Interactive interactive seat map', 'Secure JWT token sessions', 'Booking history tracking'],
    images: [
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80'
    ],
    githubUrl: 'https://github.com/parth-bhayani/flight-booking-system',
    liveDemoUrl: 'https://github.com/parth-bhayani/flight-booking-system',
    category: 'MERN Stack Development',
    status: 'Published',
    date: new Date()
  }
];

const seedDB = async () => {
  try {
    await connectDB();

    // Clear existing
    await AdminUser.deleteMany({});
    await Skill.deleteMany({});
    await Project.deleteMany({});
    await Experience.deleteMany({});
    await Certificate.deleteMany({});
    await Testimonial.deleteMany({});
    await Blog.deleteMany({});

    console.log('Database cleared.');

    // Create default Admin User
    const admin = new AdminUser({
      username: 'admin',
      password: 'admin123' // Will be hashed automatically by schema pre-save hook
    });
    await admin.save();
    console.log('Admin user created successfully (username: admin, password: admin123)');

    // Seed Collections
    await Skill.insertMany(sampleSkills);
    console.log('Skills seeded.');

    await Project.insertMany(sampleProjects);
    console.log('Projects seeded.');

    await Experience.insertMany(sampleExperiences);
    console.log('Experiences seeded.');

    await Certificate.insertMany(sampleCertificates);
    console.log('Certificates seeded.');

    await Testimonial.insertMany(sampleTestimonials);
    console.log('Testimonials seeded.');

    await Blog.insertMany(sampleBlogs);
    console.log('Blogs seeded.');

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding Error:', error);
    process.exit(1);
  }
};

seedDB();
