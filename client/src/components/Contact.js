import { useState, useEffect } from 'react';
import { SectionLabel } from './UI';
import axios from 'axios';
import { motion } from 'framer-motion';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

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

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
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

    const contactSection = document.getElementById('contact');
    if (contactSection) observer.observe(contactSection);

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');

    try {
      await axios.post(`${API_URL}/api/contact`, form);
      setSent(true);
    } catch (err) {
      setError('Failed to send message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-28 border-t border-[#111] bg-[#0b0b0b]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>06 — Contact</SectionLabel>

        <motion.div
          className="grid md:grid-cols-2 gap-16"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          {/* Left */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              Let's build something <br />
              <span className="text-[#555]">together.</span>
            </h2>
            <p className="text-[#777] text-sm leading-relaxed mb-10 max-w-sm">
              I'm open to full-time roles, freelance projects, and interesting
              collaborations. If you have something in mind, I'd love to hear about it.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  ),
                  label: 'Email',
                  value: 'safwanr226y@gmail.com',
                  href: 'mailto:safwanr226y@gmail.com',
                },
                {
                  icon: (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  ),
                  label: 'LinkedIn',
                  value: 'linkedin.com/in/mohd-safwan',
                  href: 'https://www.linkedin.com/in/mohd-safwan-649a84315/',
                },
                {
                  icon: (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  ),
                  label: 'GitHub',
                  value: 'github.com/MohdSafwan-ai',
                  href: 'https://github.com/MohdSafwan-ai',
                },
                {
                  icon: (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  ),
                  label: 'Phone',
                  value: '+91 9027417028',
                  href: 'tel:+919027417028',
                },
              ].map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.label !== 'Email' && item.label !== 'Phone' ? '_blank' : undefined}
                  rel={item.label !== 'Email' && item.label !== 'Phone' ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 p-4 rounded-xl border border-[#1a1a1a] hover:border-[#2a2a2a] hover:bg-[#111] transition-all duration-200 group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  whileHover={{ x: 4 }}
                >
                  <motion.div className="w-9 h-9 rounded-lg bg-[#161616] border border-[#232323] flex items-center justify-center text-[#555] group-hover:text-white transition-colors"
                    whileHover={{ rotate: 10 }}
                  >
                    {item.icon}
                  </motion.div>
                  <div>
                    <div className="text-[10px] font-mono text-[#444] tracking-wider uppercase mb-0.5">
                      {item.label}
                    </div>
                    <div className="text-sm text-[#b5b5b5] group-hover:text-white transition-colors">
                      {item.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className="p-8 rounded-2xl border border-[#1a1a1a] bg-[#111]"
            variants={itemVariants}
          >
            {sent ? (
              <motion.div
                className="h-full flex flex-col items-center justify-center text-center py-12"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <motion.div
                  className="w-14 h-14 rounded-full bg-[#0d2416] border border-[#1a3d2b] flex items-center justify-center mb-6"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#3dd68c"
                    strokeWidth="2"
                  >
                    <path
                      d="M20 6L9 17l-5-5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">Message sent.</h3>
                <p className="text-[#555] text-sm">
                  I'll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { id: 'name', label: 'Name', type: 'text', placeholder: 'Your full name' },
                  { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
                ].map((field, idx) => (
                  <motion.div
                    key={field.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                  >
                    <label
                      htmlFor={field.id}
                      className="block text-[11px] font-mono text-[#555] tracking-wider uppercase mb-2"
                    >
                      {field.label}
                    </label>
                    <motion.input
                      id={field.id}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.id]}
                      onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 bg-[#0b0b0b] border border-[#232323] rounded-xl text-sm text-white placeholder-[#333] focus:outline-none focus:border-[#444] transition-colors font-mono"
                      whileFocus={{
                        boxShadow: '0 0 20px rgba(61,214,140,0.1)',
                        borderColor: '#3dd68c',
                      }}
                    />
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ delay: 0.6 }}
                >
                  <label
                    htmlFor="message"
                    className="block text-[11px] font-mono text-[#555] tracking-wider uppercase mb-2"
                  >
                    Message
                  </label>
                  <motion.textarea
                    id="message"
                    rows={5}
                    placeholder="Tell me about your project..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    className="w-full px-4 py-2.5 bg-[#0b0b0b] border border-[#232323] rounded-xl text-sm text-white placeholder-[#333] focus:outline-none focus:border-[#444] transition-colors resize-none font-mono"
                    whileFocus={{
                      boxShadow: '0 0 20px rgba(61,214,140,0.1)',
                      borderColor: '#3dd68c',
                    }}
                  />
                </motion.div>

                {error && (
                  <motion.p
                    className="text-red-400 text-xs font-mono"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {error}
                  </motion.p>
                )}

                <motion.button
                  type="submit"
                  disabled={sending}
                  className="w-full py-2.5 bg-white text-black text-sm font-semibold rounded-full hover:bg-[#e8e8e8] transition-colors duration-200 disabled:opacity-50"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  animate={sending ? { opacity: 0.6 } : { opacity: 1 }}
                >
                  {sending ? 'Sending...' : 'Send message →'}
                </motion.button>
              </form>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
