import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/register">Register</Link>
        </li>
        <li>
          <Link to="/apply-referral">Apply Referral</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
