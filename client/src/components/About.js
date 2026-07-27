import { Badge, SectionLabel } from './UI';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const stats = [
  { value: '10+', label: 'Projects Completed' },
  { value: '12+', label: 'Technologies' },
  { value: '15+', label: 'GitHub Repos' },
  { value: '1+', label: 'Years Building' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function About() {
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

    const aboutSection = document.getElementById('about');
    if (aboutSection) observer.observe(aboutSection);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-28 border-t border-[#111]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>01 — About</SectionLabel>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Portrait with reveal animation */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#111] border border-[#232323]">
              <motion.img
                src="/profile.jpg"
                alt="Mohd Safwan — Full Stack Developer"
                className="w-full h-full object-cover opacity-80"
                whileHover={{ opacity: 1, scale: 1.02 }}
                transition={{ duration: 0.4 }}
              />
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 to-transparent" />
            </div>
            {/* Corner accent */}
            <motion.div
              className="absolute -bottom-3 -right-3 w-24 h-24 border border-[#232323] rounded-2xl -z-10"
              animate={{ rotate: [0, 2, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>

          {/* Bio with stagger animation */}
          <motion.div
            className="pt-4"
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
          >
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl font-bold tracking-tight mb-6 leading-tight"
            >
              Building products people <br />
              <span className="text-[#555]">actually want to use.</span>
            </motion.h2>

            <div className="space-y-4 text-[#b5b5b5] text-[15px] leading-relaxed">
              <motion.p variants={itemVariants}>
                I'm a Full Stack MERN Developer with a strong passion for building modern,
                scalable, and user-friendly web applications. I specialize in the MERN stack
                and enjoy developing complete solutions — from responsive React frontends to
                secure Express and Node.js backends with MongoDB.
              </motion.p>
              <motion.p variants={itemVariants}>
                I focus on writing clean, maintainable code, designing RESTful APIs,
                implementing authentication systems, and deploying production-ready
                applications. I'm constantly learning new technologies and always looking for
                opportunities to solve real-world problems through software.
              </motion.p>
              <motion.p variants={itemVariants}>
                When I'm not coding, I'm exploring new tools, contributing to open source,
                or diving deeper into system design and cloud architecture.
              </motion.p>
            </div>

            <motion.div
              className="flex flex-wrap gap-2 mt-8"
              variants={itemVariants}
            >
              {['REST APIs', 'JWT Auth', 'Google OAuth', 'Deployment'].map((t) => (
                <motion.div
                  key={t}
                  whileHover={{ y: -2, boxShadow: '0 4px 12px rgba(255,255,255,0.1)' }}
                >
                  <Badge>{t}</Badge>
                </motion.div>
              ))}
            </motion.div>

            {/* Stats grid */}
            <motion.div
              className="grid grid-cols-2 gap-3 mt-10"
              variants={containerVariants}
              initial="hidden"
              animate={isVisible ? 'visible' : 'hidden'}
            >
              {stats.map((s) => (
                <motion.div
                  key={s.label}
                  variants={itemVariants}
                  className="p-5 rounded-xl border border-[#1a1a1a] bg-[#0b0b0b]"
                  whileHover={{
                    borderColor: '#2a2a2a',
                    backgroundColor: '#111',
                    y: -2,
                  }}
                >
                  <motion.div
                    className="text-2xl font-bold tracking-tight text-white mb-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    {s.value}
                  </motion.div>
                  <div className="text-xs text-[#555] font-mono tracking-wide">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
