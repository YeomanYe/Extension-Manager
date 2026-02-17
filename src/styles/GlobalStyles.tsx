import { Global, css } from '@emotion/react';

export const globalStyles = css`
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Orbitron:wght@500;700;900&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body {
    width: 100%;
    height: 100%;
    font-family: 'JetBrains Mono', monospace;
    background: #0a0a0f;
    color: #f0f0f5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  #root {
    width: 100%;
    height: 100%;
  }

  /* Scrollbar Styling */
  ::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  ::-webkit-scrollbar-thumb {
    background: rgba(0, 255, 200, 0.12);
    border-radius: 2px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #00ffc8;
  }

  /* Selection */
  ::selection {
    background: rgba(0, 255, 200, 0.2);
    color: #00ffc8;
  }

  /* Focus Visible */
  :focus-visible {
    outline: 2px solid #00ffc8;
    outline-offset: 2px;
  }

  /* Links */
  a {
    color: #00ffc8;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }

  /* Typography */
  h1, h2, h3, h4, h5, h6 {
    font-family: 'Orbitron', sans-serif;
    font-weight: 700;
  }

  code, pre {
    font-family: 'JetBrains Mono', monospace;
  }
`;

export const GlobalStyles = () => <Global styles={globalStyles} />;

export default GlobalStyles;
