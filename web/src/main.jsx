/* prtracker web — entry point.
 * React, ReactDOM, lucide, the design-system bundle and the mock data.js are all
 * loaded as classic <script> globals in index.html (the DS bundle expects a global
 * `React`), so here we just read those globals and mount <App />. */
import './app.css';
import { App } from './App.jsx';

window.ReactDOM.createRoot(document.getElementById('app')).render(<App />);
