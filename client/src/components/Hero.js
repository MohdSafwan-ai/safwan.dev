import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  const [text, setText] = useState('');
  const [offsetY, setOffsetY] = useState(0);
  const full = 'Full Stack MERN Developer';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(full.slice(0, i + 1));
      i++;
      if (i >= full.length) clearInterval(interval);
    }, 55);
    return () => clearInterval(interval);
  }, []);

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center dot-grid overflow-hidden pt-14"
    >
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,transparent_40%,#050505_100%)]"
        style={{ y: offsetY * 0.5 }}
      />

      {/* Subtle center glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse,rgba(255,255,255,0.02)_0%,transparent_70%)] pointer-events-none"
        style={{ y: offsetY * 0.3 }}
      />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6 pt-24 pb-20 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Available label */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-3 py-1 border border-[#232323] rounded-full mb-10 bg-[#0b0b0b]"
          whileHover={{ borderColor: '#444', backgroundColor: '#111' }}
        >
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-[#3dd68c]"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-[11px] font-mono text-[#777] tracking-wider">
            Available for opportunities
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-[clamp(3rem,9vw,7rem)] font-bold tracking-[-0.04em] leading-none mb-6 text-white"
        >
          Mohd Safwan
        </motion.h1>

        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-1 mb-8 h-9"
        >
          <span className="text-[clamp(1rem,2.5vw,1.4rem)] font-mono text-[#b5b5b5] tracking-tight">
            {text}
          </span>
          <span className="w-0.5 h-6 bg-[#555] cursor-blink" />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-[#777] text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-12"
        >
          Building scalable web applications with MongoDB, Express, React, and Node.js.
          Focused on clean architecture, great developer experience, and shipping products that work.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-3 flex-wrap"
        >
          <motion.a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-black text-sm font-semibold rounded-full transition-all duration-200"
            whileHover={{
              backgroundColor: '#e8e8e8',
              scale: 1.05,
              boxShadow: '0 10px 30px rgba(255,255,255,0.2)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            View Projects
            <motion.svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <path
                d="M2.5 7h9M7.5 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          </motion.a>
          <motion.a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-2.5 border border-[#232323] text-sm font-medium text-[#b5b5b5] rounded-full bg-[#0b0b0b]"
            whileHover={{
              borderColor: '#444',
              color: '#ffffff',
              backgroundColor: '#111',
            }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path
                d="M6.5 1v8M2.5 7l4 4 4-4M1 12h11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Download Resume
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-[10px] font-mono text-[#555] tracking-widest uppercase">
            scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-[#333] to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
