// Navbar.js //

import './Navbar.scss';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Packages', href: '#packages' },
  { label: 'Brands', href: '#brands' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  return (
    <header className="navbar">
      <a className="navbar__brand" href="#intro">Jamie Caudill</a>
      <nav className="navbar__links">
        {links.map((link) => (
          <a className="navbar__link" href={link.href} key={link.label}>{link.label}</a>
        ))}
      </nav>
      <a className="navbar__cta" href="#contact">Join the Email List</a>
    </header>
  )
}

export default Navbar;
