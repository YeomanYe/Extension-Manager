import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from '@emotion/react';
import { PopupApp } from './src/PopupApp';
import theme from './src/styles/theme';
import GlobalStyles from './src/styles/GlobalStyles';
import './src/PopupApp.css';

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <PopupApp />
    </ThemeProvider>
  </React.StrictMode>
);
