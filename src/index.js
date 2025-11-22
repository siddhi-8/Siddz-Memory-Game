import React from 'react';
import ReactDOM from 'react-dom/client'; // Keep this import
import './index.css';
import App from './App';

// 1. Get the container DOM element using its ID ('root')
const container = document.getElementById('root');

// 2. Use the createRoot function to create a new root instance
const root = ReactDOM.createRoot(container);

// 3. Call render on the new root instance
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);