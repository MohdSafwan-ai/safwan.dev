import { Badge, SectionLabel } from './UI';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const skillCategories = [
  {
    label: 'Frontend',
    skills: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Vite', 'Redux Toolkit', 'Context API'],
  },
  {
    label: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST API', 'JWT Authentication', 'Google OAuth'],
  },
  {
    label: 'Database',
    skills: ['MongoDB', 'Mongoose'],
  },
  {
    label: 'Tools & DevOps',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Render', 'Vercel'],
  },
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
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function Skills() {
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

    const skillsSection = document.getElementById('skills');
    if (skillsSection) observer.observe(skillsSection);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-28 border-t border-[#111] bg-[#0b0b0b]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>02 — Skills</SectionLabel>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Technologies I work with
          </h2>
          <p className="text-[#555] text-sm max-w-xs text-right leading-relaxed">
            Focused on the MERN stack with strong foundations in frontend, backend, and deployment.
          </p>
        </div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          {skillCategories.map((cat) => (
            <motion.div
              key={cat.label}
              variants={itemVariants}
              className="card-lift p-6 rounded-2xl border border-[#232323] bg-[#111]"
            >
              <div className="text-[10px] font-mono text-[#555] tracking-[0.2em] uppercase mb-4">
                {cat.label}
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <Badge key={s} size="xs">
                    {s}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
