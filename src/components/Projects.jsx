import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 4rem 2rem;
  background: #ffffff;
  text-align: center;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const Card = styled.div`
  padding: 2rem;
  border: 1px solid #ddd;
  border-radius: 10px;
  background: #fafafa;
  transition: box-shadow 0.3s;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`;

const Projects = () => {
  const projectList = [
    { name: "Form Validation App", desc: "Form with live validation and console logging." },
    { name: "Pokemon Search App", desc: "Search Pokémon using real-time API." },
    { name: "Traffic Light App", desc: "Simple React-based traffic light simulation." },
    { name: "To-Do App", desc: "Task tracker with checklist and delete options." },
    { name: "MovieMate", desc: "Movie search with API and React Router." }
  ];

  return (
    <Section id="projects">
      <h2>Projects</h2>
      <Grid>
        {projectList.map((proj, index) => (
          <Card key={index}>
            <h3>{proj.name}</h3>
            <p>{proj.desc}</p>
          </Card>
        ))}
      </Grid>
    </Section>
  );
};

export default Projects;