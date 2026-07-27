import { useState, useEffect } from 'react';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['About', 'Skills', 'Projects', 'Experience', 'GitHub', 'Contact'];

  // Smooth scroll handler
  const handleScrollToSection = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Close mobile menu after clicking
      setMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'nav-blur bg-[rgba(5,5,5,0.85)] border-b border-[#1a1a1a]' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => handleScrollToSection(e, 'hero')}
          className="text-sm font-semibold tracking-tight text-white hover:text-[#777] transition-colors cursor-pointer"
        >
          safwan<span className="text-[#555]">.dev</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={(e) => handleScrollToSection(e, l.toLowerCase())}
              className="px-3 py-1.5 text-sm text-[#777] hover:text-white transition-colors duration-200 rounded-md hover:bg-[#111] cursor-pointer"
            >
              {l}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          onClick={(e) => handleScrollToSection(e, 'contact')}
          className="hidden md:inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium text-black bg-white rounded-full hover:bg-[#e8e8e8] transition-colors duration-200 cursor-pointer"
        >
          Hire me
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1 p-2"
          aria-label="Menu"
        >
          <span
            className={`block w-5 h-0.5 bg-white transition-all ${
              menuOpen ? 'rotate-45 translate-y-1.5' : ''
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-white transition-all ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-white transition-all ${
              menuOpen ? '-rotate-45 -translate-y-1.5' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#1a1a1a] bg-[#050505] px-6 py-4 flex flex-col gap-1 animate-fade-in-up">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={(e) => handleScrollToSection(e, l.toLowerCase())}
              className="py-2 text-sm text-[#b5b5b5] hover:text-white transition-colors cursor-pointer"
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
