import React from 'react';
import styled from 'styled-components';


const Foot = styled.footer`
  padding: 2rem 1rem;
  background: #1a1a1a;
  color: white;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const Socials = styled.div`
  display: flex;
  gap: 1rem;
  a {
    color: white;
    font-size: 1.5rem;
    transition: color 0.3s;

    &:hover {
      color: #00bcd4;
    }
  }
`;

const Message = styled.p`
  font-size: 0.9rem;
  color: #ccc;
`;

const Footer = () => {
  return (
    <Foot>
   <Message>Keep learning, keep building. 🚀</Message>
</Foot>
  );
};

export default Footer;
