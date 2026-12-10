import React from 'react';
import useDocumentTitle from '../hooks/useDocumentTitle';

const facts = [
  { label: 'Name', value: 'Brent Yram Buce' },
  { label: 'Program', value: 'BS Information Technology' },
  { label: 'School', value: 'Asia Pacific College' },
  { label: 'Section', value: 'MOBPROG IT252' },
];
const interests = ['Playing console games like NBA 2K26, GTA 5, and Tekken 7', 'Playing guitar', 'Driving', 'Spending time with family'];

const About = () => {
  useDocumentTitle('About');
  return (
    <main className="container">
      <h1>About me</h1>
      <p className="lead">I am an IT student who enjoys exploring new technology and developing new skills. Aside from academics, I also enjoy playing games on my console like NBA 2k26, GTA 5, Tekken 7, etc. Also I love playing guitar, and spending quality time with my family.</p>
      <h2>Quick facts</h2>
      <div className="table-wrap">
        <table>
          <caption className="muted">Basic information</caption>
          <thead><tr><th scope="col">Item</th><th scope="col">Details</th></tr></thead>
          <tbody>
            {facts.map((f) => (
              <tr key={f.label}><th scope="row" style={{ background: 'transparent', color: 'inherit' }}>{f.label}</th><td>{f.value}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>Interests</h2>
      <ul>
        {interests.map((i) => <li key={i}>{i}</li>)}
      </ul>
    </main>
  );
};

export default About;
