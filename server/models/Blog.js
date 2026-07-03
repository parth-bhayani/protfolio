import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, trim: true },
  content: { type: String, required: true },
  author: { type: String, default: 'Admin' },
  image: { type: String, default: '' },
  tags: [{ type: String }],
  readTime: { type: String, default: '5 min read' },
  status: { type: String, enum: ['Published', 'Draft'], default: 'Published' }
}, { timestamps: true });

const Blog = mongoose.model('Blog', blogSchema);
export default Blog;
