import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true }, // e.g., "CTO at TechCorp"
  message: { type: String, required: true },
  avatar: { type: String, default: '' } // URL or fallback
}, { timestamps: true });

const Testimonial = mongoose.model('Testimonial', testimonialSchema);
export default Testimonial;
