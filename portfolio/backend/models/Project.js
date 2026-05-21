const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  longDescription: {
    type: String,
    maxlength: [2000, 'Long description cannot exceed 2000 characters']
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80'
  },
  techStack: [{
    type: String,
    trim: true
  }],
  category: {
    type: String,
    enum: ['frontend', 'backend', 'fullstack', 'mobile', 'other'],
    default: 'fullstack'
  },
  liveUrl: { type: String, trim: true },
  githubUrl: { type: String, trim: true },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 }
}, { 
  timestamps: true 
});

projectSchema.index({ category: 1, featured: -1, order: 1 });

module.exports = mongoose.model('Project', projectSchema);
