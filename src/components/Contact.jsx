import React from 'react';
import styled from 'styled-components';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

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

const ContactLink = styled.a`
  font-size: 0.9rem;
  color: #00bcd4;
  text-decoration: underline;
  margin-top: 0.5rem;

  &:hover {
    color: #0097a7;
  }
`;

const Footer = () => {
  return (
    <Foot>
      <Socials>
        <a
          href="https://github.com/ybaral2112"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/yamunabaral?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BDMTz5BC6QICyDtKwjZdupw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>
      </Socials>
      <Message>
        Built with ❤️ using React & Styled Components — {new Date().getFullYear()}
      </Message>
      <ContactLink href="#contact">Let’s Connect</ContactLink>
    </Foot>
  );
};

export default Footer;
