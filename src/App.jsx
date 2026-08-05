import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Layout components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

// New components
import LoadingScreen from './components/LoadingScreen';
import ProjectDetail from './components/ProjectDetail';

// Main page content (all sections except the detail page)
function MainPage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading of assets (e.g., images, fonts, etc.)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Fade‑in on scroll – runs ONLY after loading finishes
  useEffect(() => {
    if (!isLoading) {
      const sections = document.querySelectorAll('.section-wrapper, #hero, #contact');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('fade-in-visible');
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );

      sections.forEach(el => {
        el.classList.add('fade-in'); // initial hidden state
        observer.observe(el);
      });

      return () => observer.disconnect();
    }
  }, [isLoading]); // <-- key: runs when isLoading changes to false

  // Show loading screen while loading
  if (isLoading) {
    return <LoadingScreen onLoaded={() => setIsLoading(false)} />;
  }

  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}