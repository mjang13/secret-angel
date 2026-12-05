import './css/style.css';
import App from './App.js';
import {createRoot} from 'react-dom/client';

const root = createRoot(
    document.getElementById('react-container')
);

root.render(<App />);