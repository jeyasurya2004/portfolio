import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { X, ExternalLink, Github, Play, Pause } from 'lucide-react';
import visionAssistantVideo from '../assets/videos/visionAssistantVideo.mp4';
import copbotVideo from '../assets/videos/copbotVideo.mp4';
import salesForecastingVideo from '../assets/videos/salesForecastingVideo.mp4';
import jobmatchAiVideo from '../assets/videos/jobmatchAIVideo.mp4';

interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  techStack: string[];
  videoUrl: string;
  demoUrl?: string;
  githubUrl?: string;
  category: string;
}

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isPlaying, setIsPlaying] = useState<{ [key: string]: boolean }>({});
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  const projects: Project[] = [
    {
      id: 'vision-assistant',
      title: 'Vision Assistant',
      description: 'AI-powered vision system using YOLOv8 and NVIDIA VILA for real-time object detection and visual understanding',
      detailedDescription: 'Advanced computer vision application that combines object detection with natural language processing to provide intelligent visual assistance. Built with YOLOv8 for real-time object detection and NVIDIA VILA for visual understanding. Features include real-time video processing, object recognition, scene understanding, and natural language descriptions of visual content.',
      techStack: ['Python', 'YOLOv8', 'NVIDIA VILA', 'OpenCV', 'PyTorch', 'Streamlit'],
      videoUrl: visionAssistantVideo,
      category: 'AI/ML',
    },
    {
      id: 'copbot',
      title: 'CopBot',
      description: 'AI Police-Citizen Chatbot for seamless communication and public service delivery',
      detailedDescription: 'Intelligent chatbot system designed to bridge communication between law enforcement and citizens. Features natural language processing, multilingual support, and secure data handling for efficient public service delivery. Includes complaint filing, status tracking, emergency assistance, and community engagement features.',
      techStack: ['Python', 'Streamlit', 'NLP', 'LangChain', 'PostgreSQL', 'FastAPI'],
      videoUrl: copbotVideo,
      category: 'AI/ML',
    },
    {
      id: 'sales-forecasting',
      title: 'Retail Sales Forecasting',
      description: 'Time Series analysis with ML models for accurate sales prediction and business intelligence',
      detailedDescription: 'Comprehensive sales forecasting system using time series analysis and regression models. Incorporates seasonal patterns, market trends, and external factors to provide accurate sales predictions for retail businesses. Features include trend analysis, seasonal decomposition, and predictive modeling.',
      techStack: ['Python', 'Scikit-learn', 'Time Series', 'Pandas', 'Matplotlib', 'Prophet'],
      videoUrl: salesForecastingVideo,
      category: 'Data Science',
    },
    {
      id: 'jobmatch-ai',
      title: 'JobMatch AI',
      description: 'Multi-Agent Role-Fit Recommendation System for intelligent job matching',
      detailedDescription: 'Advanced AI system that matches candidates with job opportunities using multi-agent architecture. Analyzes skills, experience, and cultural fit to provide personalized job recommendations and career guidance. Features include resume parsing, skill assessment, and compatibility scoring.',
      techStack: ['Python', 'Multi-Agent Systems', 'NLP', 'ML', 'FastAPI', 'MongoDB'],
      videoUrl: jobmatchAiVideo,
      category: 'AI/ML',
    },
  ];

    const toggleVideo = (projectId: string) => {
    const video = videoRefs.current[projectId];
    if (video) {
      if (video.paused) {
        video.play();
        setIsPlaying(prev => ({ ...prev, [projectId]: true }));
      } else {
        video.pause();
        setIsPlaying(prev => ({ ...prev, [projectId]: false }));
      }
    }
  };

  // Individual project component with its own intersection observer
  const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
    const [ref, inView] = useInView({
      threshold: 0.3,
      triggerOnce: true,
    });

    useEffect(() => {
      if (inView) {
        const video = videoRefs.current[project.id];
        if (video) {
          video.play().catch(() => {
            // Handle autoplay restrictions
          });
          setIsPlaying(prev => ({ ...prev, [project.id]: true }));
        }
      }
    }, [inView, project.id]);

    return (
      <motion.div
        ref={ref}
        className="mb-32 last:mb-0"
        initial={{ opacity: 0, y: 100 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ 
          duration: 0.8, 
          delay: 0.2,
          ease: [0.25, 0.46, 0.45, 0.94] 
        }}
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video Section */}
          <motion.div
            className={`relative overflow-hidden rounded-3xl group ${
              index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'
            }`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ 
              duration: 0.8, 
              delay: 0.4,
              ease: [0.25, 0.46, 0.45, 0.94] 
            }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="aspect-video bg-[#111111] rounded-3xl overflow-hidden border border-[#333] hover:border-[#007aff] transition-all duration-500">
              <motion.video
                ref={(el) => {
                  if (el) videoRefs.current[project.id] = el;
                }}
                src={project.videoUrl}
                className="w-full h-full object-cover cursor-hover"
                muted
                loop
                playsInline
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                onClick={() => toggleVideo(project.id)}
              />
              
              {/* Video Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Play/Pause Button */}
              <motion.button
                onClick={() => toggleVideo(project.id)}
                className="absolute top-6 right-6 p-3 bg-[#0a0a0a]/80 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-hover"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {isPlaying[project.id] ? (
                  <Pause className="w-5 h-5 text-white" />
                ) : (
                  <Play className="w-5 h-5 text-white" />
                )}
              </motion.button>

              {/* Category Badge */}
              <div className="absolute top-6 left-6">
                <motion.span
                  className="text-sm font-semibold px-4 py-2 bg-[#007aff]/20 text-[#007aff] rounded-full backdrop-blur-sm border border-[#007aff]/30"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6, duration: 0.6 }}
                >
                  {project.category}
                </motion.span>
              </div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            className={`space-y-6 ${
              index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'
            }`}
            initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ 
              duration: 0.8, 
              delay: 0.3,
              ease: [0.25, 0.46, 0.45, 0.94] 
            }}
          >
            <motion.h3
              className="text-4xl lg:text-5xl font-bold leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              {project.title}
            </motion.h3>

            <motion.p
              className="text-lg lg:text-xl opacity-80 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              {project.description}
            </motion.p>

            {/* Tech Stack */}
            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              {project.techStack.map((tech, techIndex) => (
                <motion.span
                  key={tech}
                  className="px-4 py-2 bg-[#39ff14]/20 text-[#39ff14] text-sm rounded-full border border-[#39ff14]/30 cursor-hover"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ 
                    delay: 1.1 + techIndex * 0.1, 
                    duration: 0.5,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.3, duration: 0.8 }}
            >
              <motion.button
                onClick={() => setSelectedProject(project)}
                className="cursor-hover bg-gradient-to-r from-[#007aff] to-[#39ff14] text-[#0a0a0a] px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Details →
              </motion.button>

              {project.demoUrl && (
                <motion.a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-hover flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#007aff] text-[#007aff] rounded-full font-semibold text-lg hover:bg-[#007aff] hover:text-[#0a0a0a] transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink className="w-5 h-5" />
                  Live Demo
                </motion.a>
              )}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    );
  };

  // Main section header
  const [headerRef, headerInView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <section className="py-20 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-5xl lg:text-7xl font-bold mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Featured{' '}
            <span className="bg-gradient-to-r from-[#007aff] to-[#39ff14] bg-clip-text text-transparent">
              Projects
            </span>
          </motion.h2>
          <motion.p
            className="text-xl opacity-80 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Exploring the intersection of AI, data science, and innovative problem-solving
          </motion.p>
        </motion.div>

        {/* Projects List */}
        <div className="space-y-0">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="relative bg-[#111111] rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-[#333]"
                initial={{ scale: 0.9, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 50 }}
                transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-10 p-2 bg-[#222] rounded-full hover:bg-[#333] transition-colors cursor-hover"
                >
                  <X size={20} />
                </button>

                {/* Modal Video */}
                <div className="h-64 lg:h-80 overflow-hidden rounded-t-2xl">
                  <video
                    src={selectedProject.videoUrl}
                    className="w-full h-full object-cover"
                    controls
                    muted
                    loop
                  />
                </div>

                {/* Modal Content */}
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-sm font-semibold px-4 py-2 bg-[#007aff]/20 text-[#007aff] rounded-full">
                      {selectedProject.category}
                    </span>
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold mb-4">{selectedProject.title}</h2>
                  
                  <p className="text-lg opacity-90 leading-relaxed mb-6">
                    {selectedProject.detailedDescription}
                  </p>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3 text-[#39ff14]">Tech Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-[#39ff14]/20 text-[#39ff14] rounded-full text-sm border border-[#39ff14]/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    {selectedProject.demoUrl && (
                      <motion.a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-hover flex items-center gap-2 px-6 py-3 bg-[#007aff] text-white rounded-full hover:bg-[#0066cc] transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </motion.a>
                    )}
                    {selectedProject.githubUrl && (
                      <motion.a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-hover flex items-center gap-2 px-6 py-3 border border-[#39ff14] text-[#39ff14] rounded-full hover:bg-[#39ff14] hover:text-[#0a0a0a] transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github size={16} />
                        View Code
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;