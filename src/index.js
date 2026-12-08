import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

import './css/style.css';
import './css/bootstrap.min.css';

const container = document.getElementById('treasure_hunters');
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

//ReactDOM.render(<App />, document.getElementById('treasure_hunters'));

//import './css/bootstrap.min.css';

//import './treasure-hunters';

//require('bootstrap');

//import './bootstrap.min';
/*import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';

import registerServiceWorker from './registerServiceWorker';*/
//registerServiceWorker();
