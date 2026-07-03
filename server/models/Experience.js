import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true },
  period: { type: String, required: true, trim: true }, // e.g., "Jan 2024 - Present"
  description: { type: String, required: true }, // Markdown or string description of achievements
  order: { type: Number, default: 0 } // Sort order
}, { timestamps: true });

const Experience = mongoose.model('Experience', experienceSchema);
export default Experience;
