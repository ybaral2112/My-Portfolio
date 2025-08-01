import React from 'react';
import styled from 'styled-components';

const Nav = styled.nav`
  padding: 1rem 2rem;
  background: #1a1a1a;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const Logo = styled.h1`
  font-size: 1.5rem;
`;

const NavLinks = styled.div`
  a {
    color: white;
    margin-left: 1rem;
    text-decoration: none;
    transition: color 0.3s;

    &:hover {
      color: #00bcd4;
    }
  }
`;

const Navbar = () => {
  return (
    <Nav>
      <Logo>Yamuna</Logo>
      <NavLinks>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </NavLinks>
    </Nav>
  );
};

export default Navbar;