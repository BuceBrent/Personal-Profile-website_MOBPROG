import React, { memo } from 'react';

const ProjectCard = memo(({ title, description, tags }) => (
  <article className="card">
    <h3>{title}</h3>
    <ul className="tag-list" aria-label="Technologies and context">
      {tags.map((t) => <li key={t} className="tag">{t}</li>)}
    </ul>
    <p>{description}</p>
  </article>
));
ProjectCard.displayName = 'ProjectCard';

export default ProjectCard;
