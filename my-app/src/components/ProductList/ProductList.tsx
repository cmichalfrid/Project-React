import React, { FC, lazy, useEffect, useState } from 'react';
import './ProductList.scss';
import { ProductModel } from '../../models/ProductModel';
import { DeleteProduct, GetProductList, GetProductName, GetProductNameOrByMaxPrice, GetProductsByMaxPrice } from '../../services/product.service';
import { useDispatch, useSelector } from 'react-redux';
import { Outlet, useNavigate } from 'react-router-dom';
import { productDetails } from '../../redux/slices/productSlice';
import { log } from 'console';
import { addItem } from '../../redux/slices/cartSlice';
import { setMessage } from '../../redux/slices/massageSlice';

interface ProductListProps { }
const LazyDeleteButton = React.lazy(() => import('../ButtonDelete/ButtonDelete'));
const productLoad = 20;

const ProductList: FC<ProductListProps> = () => {

  debugger
  const navigate = useNavigate();
  const myStore = useSelector((allStore: any) => allStore.productSlice)
  const dispatch = useDispatch();
  const userSlice = useSelector((allStore: any) => allStore.userSlice);
  const [visibleCount, setVisibleCount] = useState(productLoad);
  const [myListProduct, setListProduct] = useState<ProductModel[]>([])
  const [loading, setLoading] = useState(false);
  const handleProductClick = (product: ProductModel) => {
    dispatch(productDetails({ id: product.id, name: product.name, image: product.image, price: product.price }))
    localStorage.setItem("productDetails", JSON.stringify(product));
    navigate('/navbar/productDetails')
  }
  const handleDelete = (id: any) => {
    debugger
    DeleteProduct(id).then()
    setListProduct(List => List.filter(i => i.id != id))
    dispatch(setMessage({ type: "success", text: "ההמלצה נמחקה בהצלחה" }));
  }
  useEffect(() => {

    GetProductList()
      .then((data: any) => {
        debugger
        setListProduct(data.data);
        setVisibleCount(productLoad);
      })
  }, [])
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const fullHeight = document.body.scrollHeight;

      if (scrollTop + windowHeight >= fullHeight - 100 && !loading && visibleCount < myListProduct.length) {
        setLoading(true);

        setTimeout(() => {
          setVisibleCount(prev => Math.min(prev + productLoad, myListProduct.length));
          setLoading(false);
        }, 1000);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading, visibleCount, myListProduct.length]);
  const [name, setName] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const SearchParams = () => {
    console.log('Searching with:', { name, maxPrice });
    if (name && !maxPrice) {
      GetProductName(name)
        .then((data: any) => {
          console.log('GetProductName response:', data);

          setListProduct(data.data);
          setVisibleCount(productLoad);
        });
    }
    else if (maxPrice && !name) {
      GetProductsByMaxPrice(maxPrice)
        .then((data: any) => {
          console.log('GetProductsByMaxPrice response:', data);

          setListProduct(data.data);
          setVisibleCount(productLoad);
        });
    }
    else if (maxPrice && name) {
      GetProductNameOrByMaxPrice(name, maxPrice)
        .then((data: any) => {
          console.log('GetProductNameOrByMaxPrice response:', data);

          setListProduct(data.data);
          setVisibleCount(productLoad);
        });
    }
  }

  const addCart = (product: ProductModel) => {
    dispatch(addItem(product));
    dispatch(setMessage({ type: "success", text: `!נוסף לסל'${product.name}'המוצר` }));

  }
  return <div className="ProductList">
    <div className="filter-container">
      <input
        type="text"
        placeholder="חיפוש לפי שם"
        className="filter-input"
        onChange={(e) => setName(e.target.value)}

      />
      <input
        type="number"
        placeholder="עד איזה מחיר"
        className="filter-input"
        onChange={(e) => setMaxPrice(e.target.value)}

      />
      <button onClick={() => SearchParams()} className="filter-btn">חפש</button>
    </div>

    {myListProduct.slice(0, visibleCount).map(product => (
      <div key={product.id} className="product-card">
        <img
          src={product.image}
          alt={product.name}
          onClick={() => handleProductClick(product)}
          className="product-image"
        />
        <div className="product-info">
          <div className="product-name">{product.name}</div>
          <div className="product-price">${product.price.toFixed(2)}</div>
          <button
            className="add-to-cart-btn"
            onClick={() => addCart(product)}
          >
            הוסף לסל
          </button>

          {userSlice.userDetails?.isAdmin && (
            <LazyDeleteButton deleteProduct={() => handleDelete(product.id)} />
          )}
        </div>
      </div>
    ))}

    {loading && (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    )}
  </div>

};

export default ProductList;
