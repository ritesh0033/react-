import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app/src/expense-tracker/app.jsx';


// dom= document object notation
ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);