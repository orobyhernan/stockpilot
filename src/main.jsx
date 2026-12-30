import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

/*React draws the whole app inside the div with id "root"*/
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
