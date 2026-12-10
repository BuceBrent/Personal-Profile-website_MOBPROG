import React from 'react';
import ProjectCard from '../components/ProjectCard';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { projects } from '../data/projects';

const Projects = () => {
  useDocumentTitle('Projects');
  return (
    <main className="container">
      <h1>Projects</h1>
      <div className="card-grid">
        {projects.map((p) => <ProjectCard key={p.id} {...p} />)}
      </div>
    </main>
  );
};

export default Projects;
