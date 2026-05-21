const mongoose = require('mongoose');
require('dotenv').config();

const Project = require('../models/Project');

const sampleProjects = [
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with real-time inventory management, Stripe payments, and an admin dashboard.',
    longDescription: 'A comprehensive e-commerce platform featuring real-time inventory tracking, Stripe payment integration, product search and filtering, order management, admin analytics dashboard, and email notifications. Handles 10k+ daily transactions with 99.9% uptime.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    techStack: ['Next.js', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind CSS', 'Redis'],
    category: 'fullstack',
    liveUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/yourusername/ecommerce',
    featured: true,
    order: 1
  },
  {
    title: 'AI Chat Application',
    description: 'Real-time chat app powered by OpenAI GPT-4 with WebSocket support, conversation history, and streaming responses.',
    longDescription: 'A modern AI-powered chat platform integrating OpenAI GPT-4 API with real-time streaming. Features multi-model support, conversation memory, custom system prompts, code highlighting, and export functionality. Deployed on AWS with auto-scaling.',
    image: 'https://images.unsplash.com/photo-1676299081847-824916de030a?w=800&q=80',
    techStack: ['React', 'Socket.io', 'Express', 'OpenAI API', 'Redis', 'PostgreSQL'],
    category: 'fullstack',
    liveUrl: 'https://chat.example.com',
    githubUrl: 'https://github.com/yourusername/ai-chat',
    featured: true,
    order: 2
  },
  {
    title: 'Analytics Dashboard',
    description: 'Real-time analytics dashboard with interactive D3.js charts, portfolio tracking, and automated reports.',
    longDescription: 'A powerful analytics platform with interactive data visualizations. Features drag-and-drop dashboard builder, real-time WebSocket updates, custom date ranges, CSV export, and scheduled email reports. Built for financial data visualization.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    techStack: ['React', 'D3.js', 'Node.js', 'PostgreSQL', 'Chart.js', 'WebSockets'],
    category: 'frontend',
    liveUrl: 'https://analytics.example.com',
    githubUrl: 'https://github.com/yourusername/analytics',
    featured: false,
    order: 3
  },
  {
    title: 'DevOps Pipeline CLI',
    description: 'CI/CD automation tool with Kubernetes orchestration, zero-downtime deployments, and Slack integration.',
    longDescription: 'An enterprise-grade DevOps CLI tool that automates container builds, testing pipelines, Kubernetes deployments, and rollback procedures. Integrates with GitHub Actions, Slack, and PagerDuty for incident management.',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
    techStack: ['Go', 'Docker', 'Kubernetes', 'Terraform', 'AWS', 'GitHub Actions'],
    category: 'backend',
    liveUrl: null,
    githubUrl: 'https://github.com/yourusername/devops-cli',
    featured: false,
    order: 4
  },
  {
    title: 'Social Media Mobile App',
    description: 'Cross-platform mobile app with stories, reels, live streaming, and advanced content discovery algorithm.',
    longDescription: 'A feature-rich social platform built with React Native. Includes photo/video sharing, ephemeral stories, live streaming via RTMP, push notifications, and a ML-powered content recommendation engine.',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80',
    techStack: ['React Native', 'Firebase', 'Node.js', 'GraphQL', 'AWS S3', 'Expo'],
    category: 'mobile',
    liveUrl: 'https://apps.apple.com/example',
    githubUrl: 'https://github.com/yourusername/social-app',
    featured: false,
    order: 5
  },
  {
    title: 'REST API Boilerplate',
    description: 'Production-ready Node.js REST API starter with JWT auth, rate limiting, Swagger docs, and Docker support.',
    longDescription: 'An opinionated Node.js API template following REST best practices. Includes role-based auth, API versioning, auto-generated Swagger docs, request logging, health checks, graceful shutdown, and Docker Compose setup.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    techStack: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Docker', 'Swagger', 'Jest'],
    category: 'backend',
    liveUrl: null,
    githubUrl: 'https://github.com/yourusername/api-boilerplate',
    featured: false,
    order: 6
  }
];

async function seed() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio',
      { dbName: 'portfolio' }
    );
    console.log('Connected to MongoDB');

    await Project.deleteMany({});
    const projects = await Project.insertMany(sampleProjects);
    console.log(`✅ Seeded ${projects.length} projects successfully`);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
