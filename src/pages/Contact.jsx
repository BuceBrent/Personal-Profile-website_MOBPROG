import React from 'react';
import useDocumentTitle from '../hooks/useDocumentTitle';

const linkedinUrl = ''; // paste your LinkedIn profile link here, e.g. 'https://www.linkedin.com/in/your-name'

const Contact = () => {
  useDocumentTitle('Contact');
  return (
    <main className="container">
      <h1>Contact</h1>
      <dl className="contact">
        <div><dt>Name</dt><dd>Brent Yram Buce</dd></div>
        <div><dt>Contact number</dt><dd><a href="tel:+639766550640">+639766550640</a></dd></div>
        <div><dt>Email</dt><dd><a href="mailto:bpbuce@student.apc.edu.ph">bpbuce@student.apc.edu.ph</a></dd></div>
        <div>
          <dt>LinkedIn</dt>
          <dd>
            {linkedinUrl
              ? <a href={linkedinUrl} target="_blank" rel="noreferrer">Brent Yram Buce</a>
              : 'Brent Yram Buce'}
          </dd>
        </div>
      </dl>
    </main>
  );
};

export default Contact;
