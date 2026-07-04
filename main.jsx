import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { RewardProvider } from './context/RewardContext';
import './assets/styles/index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Failed to find the root element');
}

createRoot(rootElement).render(
  <React.StrictMode>
    <RewardProvider>
      <App />
    </RewardProvider>
  </React.StrictMode>
);
