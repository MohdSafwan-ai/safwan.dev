import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import GitHubSection from './components/GitHubSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useScrollReveal from './hooks/useScrollReveal';

function App() {
  useScrollReveal();

  return (
    <div className="bg-[#050505] text-white min-h-screen">
      <Nav />
      <main>
        <Hero />
        <div data-reveal><About /></div>
        <div data-reveal><Skills /></div>
        <div data-reveal><Projects /></div>
        <div data-reveal><Experience /></div>
        <div data-reveal><GitHubSection /></div>
        <div data-reveal><Contact /></div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
