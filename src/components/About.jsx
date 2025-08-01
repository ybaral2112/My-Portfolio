import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 4rem 2rem;
  background: #f7f7f7;
  text-align: center;
`;

const About = () => {
  return (
    <Section id="about">
      <h2>About Me</h2>
      <p>I’m a frontend developer passionate about building interactive, accessible, and scalable web apps. I enjoy learning by doing — turning small project ideas into fully functional apps using React, plain CSS, and modern JavaScript.</p>
    </Section>
  );
};

export default About;