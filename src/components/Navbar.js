import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="navbar">
      <h1>GenZ</h1>
      <nav className="nav-links">
        <Link to="/">Posts</Link>
        <Link to="/users">Users</Link>
        <Link to="/notifications">Notifications</Link>
      </nav>
    </header>
  );
};

export default Navbar;
