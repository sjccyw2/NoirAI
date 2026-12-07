import { createRoot } from 'react-dom/client';
import { App } from './App';
import './dev'; // developer mode (?dev): nothing unless asked for
import './styles.css';

createRoot(document.getElementById('root')!).render(<App />);
