import React from 'react';
import LegacyBadge from '../components/LegacyBadge';
import ProfileCard from '../components/ProfileCard';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { homeSections } from '../data/home';

const Home = () => {
  useDocumentTitle('Home');
  return (
    <div className="container">
      <section className="hero">
        <div>
          <h1>Brent Yram Buce</h1>
          <LegacyBadge />
          <p className="lead">I study information technology, play guitar, and build websites. This site is my MOBPROG project.</p>
        </div>
        <img src="./img/profile.jpg" alt="Placeholder for Brent's profile photo" />
      </section>
      <h2>What you will find here</h2>
      <div className="feature-list">
        {homeSections.map((s) => (
          <ProfileCard key={s.title} {...s} to="/gallery" />
        ))}
      </div>
    </div>
  );
};

export default Home;
