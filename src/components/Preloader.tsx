import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader: React.FC = () => {
  const [currentGreeting, setCurrentGreeting] = useState(0);
  const [showFinal, setShowFinal] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const greetings = [
    { text: 'Hello' },
    { text: 'வணக்கம்' },
    { text: 'Namaste' },
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (currentGreeting < greetings.length - 1) {
        setCurrentGreeting(prev => prev + 1);
      } else {
        setShowFinal(true);
        clearInterval(timer);
      }
    }, 800);

    return () => clearInterval(timer);
  }, [currentGreeting, greetings.length]);

  return (
    <motion.div
      className="fixed inset-0 bg-[#0a0a0a] flex items-center justify-center z-50 overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            radial-gradient(circle at ${50 + mousePosition.x * 0.5}% ${50 + mousePosition.y * 0.5}%, #007aff 0%, transparent 50%),
            radial-gradient(circle at ${30 - mousePosition.x * 0.3}% ${70 - mousePosition.y * 0.3}%, #39ff14 0%, transparent 50%),
            radial-gradient(circle at ${70 + mousePosition.x * 0.4}% ${30 + mousePosition.y * 0.4}%, #007aff 0%, transparent 40%)
          `,
        }}
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 0.5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Floating Particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-gradient-to-r from-[#007aff] to-[#39ff14] rounded-full opacity-40"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            y: [null, Math.random() * window.innerHeight],
            x: [null, Math.random() * window.innerWidth],
            scale: [1, 1.5, 1],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: Math.random() * 8 + 6,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        {!showFinal ? (
          // Greeting Animation
          <div className="flex items-center justify-center min-h-[200px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentGreeting}
                className="text-center"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -50, scale: 1.1 }}
                transition={{ 
                  duration: 0.6, 
                  ease: [0.25, 0.46, 0.45, 0.94] 
                }}
              >
                <motion.h1
                  className="text-6xl md:text-8xl lg:text-9xl font-bold bg-gradient-to-r from-[#007aff] to-[#39ff14] bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    backgroundSize: '200% 200%',
                  }}
                >
                  {greetings[currentGreeting].text}
                </motion.h1>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          // Final Introduction with Photo
          <motion.div
            className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Photo */}
            <motion.div
              className="relative order-2 lg:order-1"
              initial={{ opacity: 0, x: -50, rotateY: -15 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
            >
              <motion.div
                className="relative w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80"
                animate={{
                  y: [0, -10, 0],
                  rotateY: [0, 5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  transform: `translateX(${mousePosition.x * 0.1}px) translateY(${mousePosition.y * 0.1}px)`,
                }}
              >
                {/* Glowing Background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#007aff] to-[#39ff14] rounded-full blur-xl opacity-30"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                
                {/* Profile Image Placeholder */}
                <div className="relative w-full h-full bg-gradient-to-br from-[#007aff] to-[#39ff14] rounded-full p-1">
                  <div className="w-full h-full bg-[#0a0a0a] rounded-full flex items-center justify-center overflow-hidden">
                    <motion.div
                      className="w-full h-full bg-gradient-to-br from-[#007aff]/20 to-[#39ff14]/20 rounded-full flex items-center justify-center text-6xl md:text-8xl font-bold"
                      animate={{
                        backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      <span className="bg-gradient-to-r from-[#007aff] to-[#39ff14] bg-clip-text text-transparent">
                        JS
                      </span>
                    </motion.div>
                  </div>
                </div>

                {/* Floating Ring */}
                <motion.div
                  className="absolute inset-0 border-2 border-[#007aff]/30 rounded-full"
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                    scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Text */}
            <motion.div
              className="text-center lg:text-left order-1 lg:order-2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
            >
              <motion.div
                className="mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
              >
                <motion.span
                  className="text-2xl md:text-3xl lg:text-4xl font-light text-[#007aff] block mb-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                >
                  I'm
                </motion.span>
                
                <motion.h1
                  className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4, duration: 0.8 }}
                >
                  {'Jeya Surya J'.split('').map((letter, index) => (
                    <motion.span
                      key={index}
                      className="inline-block"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 1.6 + index * 0.05,
                        duration: 0.6,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                      whileHover={{
                        y: -5,
                        color: '#007aff',
                        transition: { duration: 0.2 },
                      }}
                    >
                      {letter === ' ' ? '\u00A0' : letter}
                    </motion.span>
                  ))}
                </motion.h1>
              </motion.div>

              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2, duration: 0.8 }}
              >
                <motion.p
                  className="text-lg md:text-xl lg:text-2xl text-[#39ff14] font-medium"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2.4, duration: 0.6 }}
                >
                  AI & Data Science Student
                </motion.p>
                <motion.p
                  className="text-base md:text-lg lg:text-xl opacity-80"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2.6, duration: 0.6 }}
                >
                  ML & Full Stack Developer
                </motion.p>
              </motion.div>

              {/* Animated Dots */}
              <motion.div
                className="flex justify-center lg:justify-start gap-2 mt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.8, duration: 0.6 }}
              >
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 bg-gradient-to-r from-[#007aff] to-[#39ff14] rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Progress Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: showFinal ? 0 : 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex gap-2">
          {greetings.map((_, index) => (
            <motion.div
              key={index}
              className="w-2 h-2 rounded-full"
              animate={{
                backgroundColor: index <= currentGreeting ? '#007aff' : '#333',
                scale: index === currentGreeting ? 1.2 : 1,
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Preloader;