import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Skills: React.FC = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const skills = [
    { name: 'Python', level: 95, color: '#007aff' },
    { name: 'Machine Learning', level: 90, color: '#39ff14' },
    { name: 'Deep Learning', level: 85, color: '#007aff' },
    { name: 'Java', level: 80, color: '#39ff14' },
    { name: 'SQL', level: 88, color: '#007aff' },
    { name: 'Full Stack Development', level: 85, color: '#39ff14' },
    { name: 'Generative AI', level: 82, color: '#007aff' },
    { name: 'Web Deployment', level: 78, color: '#39ff14' },
  ];

  const certifications = [
    {
      name: 'NPTEL',
      description: 'Advanced Algorithms & Data Structures',
      logo: '🎓',
    },
    {
      name: 'IIT Bombay FOSSEE',
      description: 'Open Source Technologies',
      logo: '🏛️',
    },
    {
      name: 'Infosys Springboard',
      description: 'AI & ML Foundations',
      logo: '💼',
    },
    {
      name: 'FreeCodeCamp',
      description: 'Full Stack Development',
      logo: '🔥',
    },
  ];

  return (
    <section className="py-20 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="mb-16 text-center"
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
            Skills &{' '}
            <span className="bg-gradient-to-r from-[#007aff] to-[#39ff14] bg-clip-text text-transparent">
              Expertise
            </span>
          </motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Skills Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-8 text-[#007aff]">Technical Skills</h3>
            
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-lg">{skill.name}</span>
                    <span className="text-sm opacity-70">{skill.level}%</span>
                  </div>
                  
                  <div className="h-2 bg-[#222] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${skill.color}aa, ${skill.color})`,
                      }}
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : {}}
                      transition={{
                        delay: 0.8 + index * 0.1,
                        duration: 1,
                        ease: "easeOut",
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-8 text-[#39ff14]">Certifications</h3>
            
            <div className="grid gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  className="cursor-hover group p-6 bg-[#111111] border border-[#333] rounded-2xl hover:border-[#007aff] transition-all duration-300"
                  initial={{ opacity: 0, y: 20, rotateY: -15 }}
                  animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
                  whileHover={{ 
                    y: -5,
                    rotateX: 5,
                    transition: { duration: 0.2 }
                  }}
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      className="text-3xl"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {cert.logo}
                    </motion.div>
                    
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg mb-2 group-hover:text-[#007aff] transition-colors duration-300">
                        {cert.name}
                      </h4>
                      <p className="text-sm opacity-70 leading-relaxed">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Hover Effect Background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-[#007aff]/5 to-[#39ff14]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={false}
                  />
                </motion.div>
              ))}
            </div>

            {/* Additional Skills Tags */}
            <motion.div
              className="mt-12"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <h4 className="text-lg font-semibold mb-4 text-[#007aff]">Additional Technologies</h4>
              <div className="flex flex-wrap gap-3">
                {['TensorFlow', 'PyTorch', 'Streamlit', 'FastAPI', 'React', 'Node.js', 'Docker', 'AWS', 'Git'].map((tech, index) => (
                  <motion.span
                    key={tech}
                    className="cursor-hover px-4 py-2 bg-[#222] border border-[#39ff14]/30 text-[#39ff14] rounded-full text-sm hover:bg-[#39ff14]/20 transition-colors duration-300"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 1.7 + index * 0.05, duration: 0.3 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;