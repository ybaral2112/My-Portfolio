import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    font-family: 'Segoe UI', sans-serif;
    background: #fff;
    color: #222;
    line-height: 1.6;
  }
  h1, h2, h3 {
    margin-bottom: 1rem;
  }
`;