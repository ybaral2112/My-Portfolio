import React from 'react';
import styled from 'styled-components';

const HeroSection = styled.section`
  background: linear-gradient(to right, #141e30, #243b55);
  color: white;
  padding: 5rem 2rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 90vh;
`;

const Heading = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
  line-height: 1.2;

  span {
    color: #00bcd4;
  }

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }
`;

const Subheading = styled.p`
  font-size: 1.25rem;
  margin-bottom: 2rem;
  max-width: 600px;
  color: #ccc;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const Button = styled.a`
  display: inline-block;
  padding: 0.75rem 2rem;
  background: #00bcd4;
  color: white;
  border-radius: 30px;
  text-decoration: none;
  font-weight: bold;
  transition: background 0.3s;

  &:hover {
    background: #0097a7;
  }
`;

const Hero = () => {
  return (
    <HeroSection>
      <Heading>
        Hi, I'm <span>Yamuna Baral</span>
      </Heading>
      <Subheading>
        A passionate Frontend Developer who loves crafting beautiful and functional user interfaces.
      </Subheading>
      <Button href="#projects">View My Work</Button>
    </HeroSection>
  );
};

export default Hero;
