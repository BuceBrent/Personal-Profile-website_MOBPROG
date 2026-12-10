import React, { useState, useRef, forwardRef } from 'react';

const TextInput = forwardRef((props, ref) => <input ref={ref} type="text" {...props} />);
TextInput.displayName = 'TextInput';

const empty = { name: '', visitor: 'Classmate', rating: 'Great', message: '', student: false };

const GuestbookForm = ({ onAdd }) => {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const nameRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError('Enter your name and a message before signing.');
      nameRef.current.focus();
      return;
    }
    setError('');
    onAdd({ ...form, id: Date.now(), date: new Date() });
    setForm(empty);
  };

  return (
    <form className="stack" onSubmit={handleSubmit} noValidate>
      <label htmlFor="name">Your name
        <TextInput ref={nameRef} id="name" name="name" value={form.name} onChange={handleChange} autoComplete="name" />
      </label>
      <label htmlFor="visitor">I am a
        <select id="visitor" name="visitor" value={form.visitor} onChange={handleChange}>
          <option>Classmate</option>
          <option>Teacher</option>
          <option>Recruiter</option>
          <option>Family or friend</option>
        </select>
      </label>
      <fieldset>
        <legend>How is the website?</legend>
        {['Great', 'Good', 'Needs work'].map((r) => (
          <label key={r}>
            <input type="radio" name="rating" value={r} checked={form.rating === r} onChange={handleChange} /> {r}
          </label>
        ))}
      </fieldset>
      <label htmlFor="message">Message
        <textarea id="message" name="message" rows="4" value={form.message} onChange={handleChange} />
      </label>
      <label className="inline" htmlFor="student">
        <input id="student" type="checkbox" name="student" checked={form.student} onChange={handleChange} /> I am an APC student
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn" type="submit">Sign guestbook</button>
    </form>
  );
};

export default GuestbookForm;
