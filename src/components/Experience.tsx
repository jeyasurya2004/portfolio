import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Calendar, Award, Users } from 'lucide-react';

const Experience: React.FC = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const experiences = [
    {
      type: 'internship',
      title: 'ML Intern',
      company: 'WizBees Tech',
      location: 'Chennai',
      duration: '2024',
      description: 'Developed machine learning models for real-world applications, focusing on data preprocessing, model optimization, and deployment strategies.',
      skills: ['Python', 'Machine Learning', 'Data Analysis', 'Model Deployment'],
      icon: <Users className="w-5 h-5" />,
    },
  ];

  const achievements = [
    {
      title: 'Cyber Hackathon 2025',
      type: 'Hackathon',
      description: 'Participated in cybersecurity-focused hackathon, developing innovative security solutions.',
      year: '2025',
      award: 'Participant',
    },
    {
      title: 'Fintechathon',
      type: 'Hackathon',
      description: 'Financial technology hackathon at NIT Trichy, creating fintech innovations.',
      year: '2024',
      award: 'NIT Trichy',
    },
    {
      title: 'TechFusion Ideathon',
      type: 'Ideathon',
      description: 'Technology ideation competition focusing on emerging tech solutions.',
      year: '2024',
      award: 'Participant',
    },
  ];

  const workshops = [
    {
      title: 'Generative AI Workshop',
      description: 'Advanced techniques in generative artificial intelligence and large language models.',
      year: '2024',
    },
    {
      title: 'AR/VR Development Workshop',
      description: 'Immersive technology development and extended reality applications.',
      year: '2024',
    },
  ];

  return (
    <section className="py-20 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-5xl lg:text-7xl font-bold mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Experience &{' '}
            <span className="bg-gradient-to-r from-[#007aff] to-[#39ff14] bg-clip-text text-transparent">
              Achievements
            </span>
          </motion.h2>
        </motion.div>

        <div className="space-y-20">
          {/* Internship Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-8 text-[#007aff] flex items-center gap-3">
              <Users className="w-6 h-6" />
              Professional Experience
            </h3>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  className="cursor-hover bg-[#111111] border border-[#333] rounded-2xl p-8 hover:border-[#007aff] transition-all duration-300"
                  initial={{ opacity: 0, x: -50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-[#007aff]/20 rounded-lg text-[#007aff]">
                          {exp.icon}
                        </div>
                        <div>
                          <h4 className="text-xl font-bold">{exp.title}</h4>
                          <p className="text-[#007aff] font-medium">{exp.company}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mb-4 text-sm opacity-70">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {exp.duration}
                        </div>
                      </div>

                      <p className="leading-relaxed mb-6 opacity-90">
                        {exp.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 bg-[#39ff14]/20 text-[#39ff14] text-sm rounded-full border border-[#39ff14]/30"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Hackathons & Competitions */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-8 text-[#39ff14] flex items-center gap-3">
              <Award className="w-6 h-6" />
              Hackathons & Competitions
            </h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  className="cursor-hover bg-[#111111] border border-[#333] rounded-2xl p-6 hover:border-[#39ff14] transition-all duration-300"
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold px-3 py-1 bg-[#39ff14]/20 text-[#39ff14] rounded-full">
                      {achievement.type}
                    </span>
                    <span className="text-sm opacity-60">{achievement.year}</span>
                  </div>

                  <h4 className="font-bold text-lg mb-3 group-hover:text-[#39ff14] transition-colors">
                    {achievement.title}
                  </h4>

                  <p className="text-sm opacity-70 leading-relaxed mb-4">
                    {achievement.description}
                  </p>

                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#39ff14]" />
                    <span className="text-sm font-medium text-[#39ff14]">
                      {achievement.award}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Workshops */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-8 text-[#007aff]">Workshops & Training</h3>

            <div className="grid md:grid-cols-2 gap-6">
              {workshops.map((workshop, index) => (
                <motion.div
                  key={index}
                  className="cursor-hover bg-gradient-to-br from-[#111111] to-[#0a0a0a] border border-[#333] rounded-2xl p-6 hover:border-[#007aff] transition-all duration-300"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 1.4 + index * 0.1, duration: 0.6 }}
                  whileHover={{ scale: 1.02, y: -3 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-2 h-2 bg-[#007aff] rounded-full"></div>
                    <span className="text-sm opacity-60">{workshop.year}</span>
                  </div>

                  <h4 className="font-bold text-lg mb-3">{workshop.title}</h4>
                  <p className="text-sm opacity-70 leading-relaxed">
                    {workshop.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;