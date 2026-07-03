import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  technologies: [{ type: String }],
  features: [{ type: String }],
  images: [{ type: String }], // Array of image URLs or paths
  githubUrl: { type: String, default: '' },
  liveDemoUrl: { type: String, default: '' },
  category: { type: String, required: true, trim: true },
  status: { type: String, enum: ['Published', 'Draft'], default: 'Published' },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

const Project = mongoose.model('Project', projectSchema);
export default Project;
