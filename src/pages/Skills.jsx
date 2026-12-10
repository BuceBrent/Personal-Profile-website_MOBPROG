import React from 'react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { skills } from '../data/skills';

const Skills = () => {
  useDocumentTitle('Skills');
  return (
    <main className="container">
      <h1>Skills</h1>
      <ul className="skill-list">
        {skills.map((s) => <li key={s}>{s}</li>)}
      </ul>
    </main>
  );
};

export default Skills;
