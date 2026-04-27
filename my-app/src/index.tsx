import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { combineSlices, configureStore } from '@reduxjs/toolkit';
import { userSlice } from './redux/slices/userSlice';
import { productSlice } from './redux/slices/productSlice';
import { cartSlice } from './redux/slices/cartSlice';
import { messageSlice } from './redux/slices/massageSlice';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

const mystore = configureStore({

  reducer: combineSlices(userSlice, productSlice, cartSlice, messageSlice)
})
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider store={mystore}>
        <App />
      </Provider>
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();
