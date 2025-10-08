import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About: React.FC = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const education = [
    {
      year: '2018',
      title: 'SSLC',
      institution: 'Secondary Education',
      description: 'Completed with distinction',
    },
    {
      year: '2020',
      title: 'HSC',
      institution: 'Higher Secondary Education',
      description: 'Science stream with Mathematics',
    },
    {
      year: '2024',
      title: 'B.Tech AI & Data Science',
      institution: 'NEC Kovilpatti',
      description: 'Currently pursuing with focus on ML, DL, and GenAI',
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
            About{' '}
            <span className="bg-gradient-to-r from-[#007aff] to-[#39ff14] bg-clip-text text-transparent">
              Me
            </span>
          </motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <motion.p
              className="text-xl lg:text-2xl leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Enthusiastic B.Tech AI & Data Science student at{' '}
              <span className="text-[#007aff] font-semibold">NEC Kovilpatti</span>. 
              Passionate about Machine Learning, Deep Learning, Full Stack Development, 
              and Generative AI.
            </motion.p>

            <motion.p
              className="text-lg leading-relaxed mb-8 opacity-80"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              I build real-world AI applications with creativity and precision, combining 
              technical expertise with innovative problem-solving. My journey involves 
              exploring the intersection of{' '}
              <span className="text-[#39ff14] font-semibold">artificial intelligence</span> and{' '}
              <span className="text-[#007aff] font-semibold">practical applications</span> 
              that make a meaningful impact.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1, duration: 0.8 }}
            >
              {['AI Enthusiast', 'Problem Solver', 'Innovation Driven', 'Tech Explorer'].map((tag, index) => (
                <motion.span
                  key={tag}
                  className="px-4 py-2 bg-gradient-to-r from-[#007aff]/20 to-[#39ff14]/20 border border-[#007aff]/30 rounded-full text-sm font-medium"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Education Timeline */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-8 text-[#007aff]">Education Journey</h3>
            
            <div className="relative">
              {/* Timeline Line */}
              <motion.div
                className="absolute left-6 top-0 w-0.5 bg-gradient-to-b from-[#007aff] to-[#39ff14]"
                initial={{ height: 0 }}
                animate={inView ? { height: '100%' } : {}}
                transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
              />

              {education.map((item, index) => (
                <motion.div
                  key={item.year}
                  className="relative flex items-start mb-12"
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 1.2 + index * 0.2, duration: 0.8 }}
                >
                  {/* Timeline Dot */}
                  <motion.div
                    className="relative z-10 w-12 h-12 bg-gradient-to-r from-[#007aff] to-[#39ff14] rounded-full flex items-center justify-center mr-6"
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 1.4 + index * 0.2, duration: 0.5 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <span className="text-[#0a0a0a] font-bold text-sm">{item.year}</span>
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <motion.h4
                      className="text-xl font-bold mb-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 1.6 + index * 0.2, duration: 0.6 }}
                    >
                      {item.title}
                    </motion.h4>
                    <motion.p
                      className="text-[#007aff] mb-2 font-medium"
                      initial={{ opacity: 0, y: 10 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 1.7 + index * 0.2, duration: 0.6 }}
                    >
                      {item.institution}
                    </motion.p>
                    <motion.p
                      className="text-sm opacity-70"
                      initial={{ opacity: 0, y: 10 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 1.8 + index * 0.2, duration: 0.6 }}
                    >
                      {item.description}
                    </motion.p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;