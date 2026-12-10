import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import withLogger from './hoc/withLogger';
import Home from './pages/Home';

const About = withLogger(lazy(() => import('./pages/About')), 'About');
const Gallery = withLogger(lazy(() => import('./pages/Gallery')), 'Gallery');
const Projects = withLogger(lazy(() => import('./pages/Projects')), 'Projects');
const Skills = withLogger(lazy(() => import('./pages/Skills')), 'Skills');
const Guestbook = withLogger(lazy(() => import('./pages/Guestbook')), 'Guestbook');
const Contact = withLogger(lazy(() => import('./pages/Contact')), 'Contact');
const LoggedHome = withLogger(Home, 'Home');

const App = () => (
  <ThemeProvider>
    <HashRouter>
      <Navbar />
      <Suspense fallback={<p className="container">Loading page...</p>}>
        <Routes>
          <Route path="/" element={<LoggedHome />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/guestbook" element={<Guestbook />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<main className="container"><h1>Page not found</h1></main>} />
        </Routes>
      </Suspense>
      <footer className="site-footer">&copy; 2026 Brent Yram Buce. All Rights Reserved.</footer>
    </HashRouter>
  </ThemeProvider>
);

export default App;
