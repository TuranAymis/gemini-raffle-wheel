
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { isInfoPage, pageAt } from './i18n';
import { loadGuide } from './guides';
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

const show = (content: React.ReactNode) =>
  ReactDOM.createRoot(rootElement).render(<React.StrictMode>{content}</React.StrictMode>);

// The tools have their own addresses and are loaded only there.
const page = pageAt(window.location.pathname);
if (page) {
  void Promise.all([import('./ToolPage'), isInfoPage(page) ? null : loadGuide(page)]).then(([{ default: ToolPage }, guide]) =>
    show(<ToolPage page={page} guide={guide} />),
  );
}
else show(<App />);
