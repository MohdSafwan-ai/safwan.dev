import { useState, useEffect } from 'react';
import { Badge, StatusPill, SectionLabel } from './UI';
import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'RedBus — Bus Booking System',
    description:
      'A full-stack bus booking platform where users can search for buses, select seats, book tickets, and view booking history with role-based access control.',
    features: ['Bus Search', 'Seat Booking', 'Booking History', 'Authentication', 'Role Based Access', 'Responsive UI'],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    status: 'Live',
    github: 'https://github.com/MohdSafwan-ai/redbus-project',
    demo: 'https://redbus-project-pink.vercel.app/',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=500&fit=crop&auto=format',
  },
  {
    id: 2,
    title: 'Hotel Booking Platform',
    description:
      'A comprehensive hotel booking application with hotel listings, room booking, reservation management, and user authentication.',
    features: ['Hotel Listings', 'Room Booking', 'Reservation Management', 'Authentication', 'Responsive Design'],
    stack: ['React.js', 'Express.js', 'MongoDB', 'Node.js'],
    status: 'Live',
    github: 'https://github.com/MohdSafwan-ai/Hotel-Booking',
    demo: 'https://hotel-booking-weld-omega.vercel.app/',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&auto=format',
  },
  {
    id: 3,
    title: 'Job Portal',
    description:
      'A job portal with recruiter dashboard, job posting and application features, JWT authentication, and Google OAuth integration.',
    features: ['Recruiter Dashboard', 'Job Posting', 'Job Applications', 'JWT Authentication', 'Google OAuth'],
    stack: ['React.js', 'Express.js', 'MongoDB', 'Node.js'],
    status: 'Live',
    github: 'https://github.com/MohdSafwan-ai/job-portal',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=500&fit=crop&auto=format',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      variants={itemVariants}
      className="card-lift rounded-2xl border border-[#1a1a1a] bg-[#111] overflow-hidden group"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-[#0b0b0b]">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-60 group-hover:opacity-75 transition-opacity duration-500"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/30 to-transparent" />
        <div className="absolute top-4 right-4">
          <StatusPill status={project.status} />
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        <h3 className="text-lg font-semibold tracking-tight mb-2 text-white">
          {project.title}
        </h3>
        <p className="text-[#777] text-sm leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Stack */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.stack.map((t) => (
            <Badge key={t} size="xs">
              {t}
            </Badge>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-mono border border-[#232323] text-[#b5b5b5] rounded-full hover:border-[#444] hover:text-white transition-colors duration-200"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
          {project.demo !== '#' && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-mono bg-white text-black rounded-full hover:bg-[#e8e8e8] transition-colors duration-200"
            >
              Live Demo
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path
                  d="M1 9L9 1M9 1H3M9 1v6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          )}

          <button
            onClick={() => setExpanded(!expanded)}
            className="ml-auto text-xs font-mono text-[#555] hover:text-[#b5b5b5] transition-colors flex items-center gap-1"
          >
            {expanded ? 'Less' : 'Details'}
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
              className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
            >
              <path
                d="M2 4l3 3 3-3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Expanded details */}
        {expanded && (
          <div className="mt-6 pt-6 border-t border-[#1a1a1a] animate-fade-in-up">
            <div className="text-[10px] font-mono text-[#555] tracking-[0.15em] uppercase mb-2">
              Features
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.features.map((f) => (
                <Badge key={f} size="xs">
                  {f}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    const projectsSection = document.getElementById('projects');
    if (projectsSection) observer.observe(projectsSection);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-28 border-t border-[#111]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>03 — Projects</SectionLabel>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
              Selected work
            </h2>
            <p className="text-[#555] text-sm">
              Click "Details" on any card to see features and tech stack.
            </p>
          </div>
          <a
            href="https://github.com/MohdSafwan-ai?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-mono text-[#555] hover:text-white transition-colors link-underline self-start md:self-auto"
          >
            All projects →
          </a>
        </div>

        <motion.div
          className="grid md:grid-cols-2 gap-5"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
