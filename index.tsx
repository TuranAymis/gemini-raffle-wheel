
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { isDrawPath } from './i18n';
import { applyTheme, initialTheme } from './theme/tokens';
import './styles.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';

applyTheme(initialTheme());

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const show = (Page: React.ComponentType) =>
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <Page />
    </React.StrictMode>
  );

// The name draw has its own address and is loaded only there.
if (isDrawPath(window.location.pathname)) void import('./DrawApp').then((page) => show(page.default));
else show(App);
