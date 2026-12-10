import React from 'react';
import { Link } from 'react-router-dom';

// Card with a title, short text, and two photos. layout controls the photo shape.
const ProfileCard = ({ title, text, images, layout, to }) => (
  <article className="card">
    <h3>{title}</h3>
    <p>{text}</p>
    <div className={`card-photos photos-${layout}`}>
      {images.map((img) => (
        <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
      ))}
    </div>
    <Link to={to}>See more in the gallery</Link>
  </article>
);

export default ProfileCard;
