import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import "bootstrap/dist/css/bootstrap.min.css";
import { Provider } from 'react-redux';
// import counterStore from './Components/Store/Index';
import counterStoreToolkit from './Components/ReduxToolkit/Store/ToolkitStore';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // <React.StrictMode>
  //   <Provider store={counterStore}>
  //     <App />
  //   </Provider>

  // </React.StrictMode>

  //for reduxToolkit
  <React.StrictMode>
    <Provider store={counterStoreToolkit}>
      <App />
    </Provider>

  </React.StrictMode>
  
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
