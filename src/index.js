import React from 'react';
// import ReactDOM from 'react-dom';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { Router } from 'react-router-dom';
import reportWebVitals from './reportWebVitals';
import history from './app/history.js';
// react redux function
import { Provider } from 'react-redux';
import store from './store'
// const store = createStore(reducer);


const root = createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <Router history={history}>
      <App />
    </Router>
  </Provider>
);

// ReactDOM.render(
//   <React.StrictMode>
//     <Router history={history}>
//       <App />
//     </Router>
//   </React.StrictMode>,
//   document.getElementById('root'),
// );

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
