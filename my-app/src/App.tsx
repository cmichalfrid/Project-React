import React from 'react';
import './App.css';
import { Navigate, Route, Routes } from 'react-router-dom';

import LoginForm from './components/LoginForm/LoginForm';
import SignUpForm from './components/SignUpForm/SignUpForm';
import MyNavbar from './components/MyNavbar/MyNavbar';
import Home from './components/Home/Home';
import ProductList from './components/ProductList/ProductList';
import Profil from './components/Profil/Profil';
import AddProduct from './components/AddProduct/AddProduct';
import ProductDetails from './components/ProductDetails/ProductDetails';
import Cart from './components/Cart/Cart';
import AddReview from './components/ProductDetails/AddReview/AddReview';
import MessageToast from './components/MessageToast/MessageToast';
import { useSelector } from 'react-redux';

function App() {
  const user = useSelector((store: any) => store.userSlice.userDetails);

  return (
    <div className="App">
      <MessageToast />

      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/signup" element={<SignUpForm />} />
        <Route path="/login" element={<LoginForm />} />

        {user ? (
          <Route path="navbar" element={<MyNavbar />}>
            <Route path="home" element={<Home />} />
            <Route path="product" element={<ProductList />} />
            <Route path="productDetails" element={<ProductDetails />}>
              <Route path="addReview" element={<AddReview />} />
            </Route>
            <Route path="cart" element={<Cart />} />
            <Route path="profile" element={<Profil />} />
            <Route path="addProduct" element={<AddProduct />} />
          </Route>
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </div>
  );
}


export default App;

