// src/components/NavBar.jsx
import React from 'react';
import { Link } from 'react-scroll'; // optional for smooth scroll
import classNames from 'classnames';
import "../styles/navbar.css";

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const NavBar = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={classNames('navbar', {
        'navbar--scrolled': isScrolled,
      })}
    >
      <div className="container flex">
        <span className="navbar__brand">Joy Magdalene A</span>
        <ul className="navbar__list flex">
          {sections.map((sec) => (
            <li key={sec.id} className="navbar__item">
              <Link
                to={sec.id}
                smooth={true}
                duration={500}
                className="navbar__link"
              >
                {sec.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
