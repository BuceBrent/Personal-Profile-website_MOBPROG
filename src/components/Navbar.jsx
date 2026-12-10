import React, { useContext, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import styles from './Navbar.module.css';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/guestbook', label: 'Guestbook' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const { state, dispatch } = useContext(ThemeContext);
  const [open, setOpen] = useState(false); // mobile menu open/closed
  const closeMenu = () => setOpen(false);

  return (
    <header className={styles.navbar}>
      <button
        type="button"
        className={styles.menuBtn}
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav aria-label="Main" id="main-menu" className={`${styles.nav} ${open ? styles.open : ''}`}>
        <ul className={styles.links}>
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end onClick={closeMenu} className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
                {label}
              </NavLink>
            </li>
          ))}
          <li>
            <button className={styles.toggle} onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
              {state.darkMode ? 'Light mode' : 'Dark mode'}
            </button>
          </li>
        </ul>
      </nav>
      <NavLink to="/" className={styles.brand} onClick={closeMenu}>Brent Yram Buce</NavLink>
    </header>
  );
};

export default Navbar;
