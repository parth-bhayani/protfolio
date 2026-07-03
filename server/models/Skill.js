import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  category: { type: String, required: true, trim: true }, // e.g., Frontend, Backend, etc.
  level: { type: Number, required: true, min: 0, max: 100 }, // Animated progress percentage
  icon: { type: String, default: '' } // Lucide icon identifier
}, { timestamps: true });

const Skill = mongoose.model('Skill', skillSchema);
export default Skill;
