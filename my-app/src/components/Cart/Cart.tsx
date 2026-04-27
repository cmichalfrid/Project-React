import React, { FC, useMemo } from 'react';
import './Cart.scss';
import { useSelector } from 'react-redux';
import { ProductModel } from '../../models/ProductModel';
import { useDispatch } from 'react-redux';
import { addItem, removeItem } from '../../redux/slices/cartSlice';
import { setMessage } from '../../redux/slices/massageSlice';

interface CartProps { }
const items: any = []
const Cart: FC<CartProps> = () => {

  const dispatch = useDispatch()
  const cartSlice = useSelector((allStore: any) => allStore.cart);
  const totalPrice = useMemo(() => {
    console.log('מחשב סכום...');
    return cartSlice.items.reduce((sum: any, items: any) => sum + items.price, 0);
  }, [cartSlice.items]);
  const deleteProduct = (id: number) => {
    if (id !== undefined) {
      dispatch(removeItem(id));
    }

    dispatch(setMessage({ type: "success", text: "המוצר הוסר מן הסל" }));
  }
  return <div className="Cart">
    <h2>🛒 סל הקניות שלך</h2>
    {cartSlice.items.map((item: any) => (
      <div className="cart-item" key={item.id}>
        <img src={item.image} alt={item.name} />
        <div className="details">
          <div className="name">{item.name}</div>
          <div className="price">₪{item.price}</div>
        </div>
        <div className="quantity">

          <span>{item.quantity}</span>

        </div>
        <button onClick={() => {
          deleteProduct(item.id)
        }} className="remove-btn">הסר</button>
      </div>
    ))}

    <div className="summary">סה״כ: ₪{totalPrice}</div>
    <button className="checkout-btn">למעבר לתשלום</button>
  </div>
}

export default Cart;
