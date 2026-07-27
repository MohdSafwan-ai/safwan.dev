import { Badge, SectionLabel } from './UI';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const experiences = [
  {
    role: 'Full Stack Developer (Freelance)',
    company: 'Independent',
    period: 'Jan 2025 — Present',
    description:
      'Developing full-stack MERN applications for clients. Building secure authentication using JWT and Google OAuth. Designing responsive React interfaces. Creating REST APIs with Express.js and MongoDB. Optimizing performance and deploying via GitHub, Vercel, and Render.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'Google OAuth'],
  },
  {
    role: 'Bachelor of Computer Applications (BCA)',
    company: 'MJPRU Bareilly',
    period: 'Graduated',
    description:
      'Core curriculum covering data structures, algorithms, operating systems, database management, networking, and software engineering principles. Built multiple full-stack projects during coursework.',
    tags: ['DSA', 'OS', 'DBMS', 'Networking', 'Software Engineering'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const expSection = document.getElementById('experience');
    if (expSection) observer.observe(expSection);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="py-28 border-t border-[#111] bg-[#0b0b0b]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>04 — Experience</SectionLabel>

        <div className="grid md:grid-cols-[1fr_2fr] gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Background
            </h2>
            <p className="text-[#555] text-sm leading-relaxed">
              From student to independent developer — a focused timeline of how I got here.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line with draw animation */}
            <motion.div
              className="absolute left-0 top-2 bottom-2 w-px bg-[#1a1a1a]"
              initial={{ scaleY: 0, originY: 0 }}
              animate={isVisible ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 1, ease: 'easeInOut', delay: 0.2 }}
            />

            <motion.div
              className="space-y-12 pl-8"
              variants={containerVariants}
              initial="hidden"
              animate={isVisible ? 'visible' : 'hidden'}
            >
              {experiences.map((exp, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="relative group"
                >
                  {/* Animated dot */}
                  <motion.div
                    className="absolute -left-8 top-1 w-2 h-2 rounded-full bg-[#333] border border-[#444]"
                    whileHover={{ scale: 1.5, backgroundColor: '#3dd68c', borderColor: '#3dd68c' }}
                    animate={{ boxShadow: ['0 0 0 0 rgba(61,214,140,0.3)', '0 0 0 6px rgba(61,214,140,0)'] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  />

                  <motion.div
                    className="flex flex-wrap gap-x-4 gap-y-1 items-baseline mb-3"
                    initial={{ opacity: 0 }}
                    animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    <span className="text-base font-semibold text-white group-hover:text-[#3dd68c] transition-colors">
                      {exp.role}
                    </span>
                    <span className="text-sm text-[#555]">{exp.company}</span>
                    <span className="text-xs font-mono text-[#444] ml-auto">
                      {exp.period}
                    </span>
                  </motion.div>

                  <motion.p
                    className="text-[#777] text-sm leading-relaxed mb-4"
                    initial={{ opacity: 0 }}
                    animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                  >
                    {exp.description}
                  </motion.p>

                  <motion.div
                    className="flex flex-wrap gap-2"
                    initial={{ opacity: 0 }}
                    animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    {exp.tags.map((t) => (
                      <motion.div
                        key={t}
                        whileHover={{ y: -2 }}
                      >
                        <Badge size="xs">{t}</Badge>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
