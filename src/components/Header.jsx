import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import logoHorizontal from '../../assets/LOGO-HORIZONTAL.png';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo-link">
          <img src={logoHorizontal} alt="Construcciones Trujillo y Acabados S.A.S." className="header-logo" />
        </Link>
      </div>
    </header>
  );
};

export default Header;
