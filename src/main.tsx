import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './styles/main.css'; // Use custom main.css
import { reportVitals } from './reportVitals.ts';

// Determine the version based on a global variable or environment flag
// For demonstration, we'll use a simple flag. In a real scenario, this might be
// controlled by a build script or a URL parameter.
const isV1Broken = window.location.search.includes('version=v1-broken');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App version={isV1Broken ? 'v1-broken' : 'v2-fixed'} />
  </StrictMode>,
);

reportVitals();
