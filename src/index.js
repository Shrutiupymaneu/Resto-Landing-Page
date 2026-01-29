import React from 'react';
import ReactDOM from 'react-dom';

import './index.css';
import App from './App';

window.process = {
  env: {
    NODE_ENV: 'development'
  }
};

ReactDOM.render(<App />, document.getElementById('root'));

