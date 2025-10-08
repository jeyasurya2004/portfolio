import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const name = "Jeya Surya J";
  const title = "AI & Data Science Student";
  const subtitle = "ML & Full Stack Developer";

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center">
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(circle at ${50 + mousePosition.x}% ${50 + mousePosition.y}%, #007aff 0%, transparent 50%), radial-gradient(circle at ${30 - mousePosition.x}% ${70 - mousePosition.y}%, #39ff14 0%, transparent 50%)`,
        }}
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 1, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#007aff] rounded-full opacity-30"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            y: [null, Math.random() * window.innerHeight],
            x: [null, Math.random() * window.innerWidth],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear",
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          {/* Main Name Animation */}
          <div className="mb-8">
            {name.split('').map((letter, index) => (
              <motion.span
                key={index}
                className="inline-block text-6xl md:text-8xl lg:text-9xl font-bold"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: index * 0.1 + 0.5,
                  duration: 0.8,
                  ease: [0.6, -0.05, 0.01, 0.99],
                }}
                whileHover={{
                  y: -10,
                  color: '#007aff',
                  transition: { duration: 0.2 },
                }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </div>

          {/* Title */}
          <motion.h2
            className="text-2xl md:text-3xl lg:text-4xl font-light mb-4 text-[#007aff]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.8 }}
          >
            {title}
          </motion.h2>

          {/* Subtitle */}
          <motion.h3
            className="text-xl md:text-2xl font-light mb-12 text-[#39ff14]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.3, duration: 0.8 }}
          >
            {subtitle}
          </motion.h3>

          {/* Tagline */}
          <motion.p
            className="text-lg md:text-xl max-w-2xl leading-relaxed mb-12"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2.6, duration: 0.8 }}
          >
            Passionate about building{' '}
            <span className="text-[#007aff] font-semibold">intelligent systems</span> and{' '}
            <span className="text-[#39ff14] font-semibold">innovative solutions</span> that bridge
            the gap between artificial intelligence and real-world applications.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3, duration: 0.8 }}
          >
            <motion.button
              className="cursor-hover bg-gradient-to-r from-[#007aff] to-[#39ff14] text-[#0a0a0a] px-8 py-4 rounded-full font-semibold text-lg"
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 20px 40px rgba(0, 122, 255, 0.3)" 
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </motion.button>
            
            <motion.button
              className="cursor-hover border-2 border-[#007aff] text-[#007aff] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#007aff] hover:text-[#0a0a0a] transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-[#f5f5f5] rounded-full flex justify-center"
          animate={{ 
            y: [0, 10, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <motion.div
            className="w-1 h-3 bg-[#007aff] rounded-full mt-2"
            animate={{ 
              scaleY: [1, 0.5, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;