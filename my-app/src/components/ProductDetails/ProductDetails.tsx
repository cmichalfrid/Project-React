import React, { FC, useEffect, useState } from 'react';
import './ProductDetails.scss';
import { useSelector } from 'react-redux';
import { DeleteReview, GetReviews } from '../../services/reviews.service';
import { number } from 'yup';
import { GetUserById } from '../../services/user.service';
import { ReviewsModel } from '../../models/ReviewsModel';
import { Outlet, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addItem } from '../../redux/slices/cartSlice';
import { ProductModel } from '../../models/ProductModel';
import { setMessage } from '../../redux/slices/massageSlice';

interface ProductDetailsProps { }

const ProductDetails: FC<ProductDetailsProps> = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const userSlice = useSelector((allStore: any) => allStore.userSlice);
  const reduxProduct = useSelector((allStore: any) => allStore.productSlice?.productDetails);
  const [product, setProduct] = useState(reduxProduct);
  const [reviews, setReviews] = useState<ReviewsModel[]>([]);
  const daleteReview = (id: number) => {
    DeleteReview(id).then()
    setReviews(List => List.filter(i => i.id != id))
    dispatch(setMessage({ type: "success", text: "ההמלצב נמחקה" }));
  }
  useEffect(() => {
    if (!reduxProduct) {
      const fromStorage = localStorage.getItem("productDetails");
      if (fromStorage) {
        setProduct(JSON.parse(fromStorage));
      }
    } else {
      setProduct(reduxProduct);
    }
  }, [reduxProduct]);
  useEffect(() => {
    debugger
    const fetchReviews = async () => {
      if (!product?.id) return;
      const data = await GetReviews(product.id);
      const reviews = data.data;
      console.log('reviews from API:', reviews);

      const reviewsWithNames = await Promise.all(
        reviews.map(async (review: any) => {
          try {
            const user = await GetReviews(product.id);
            return {
              ...review,
              userName: user.data?.name || '',
            };
          } catch (error) {
            console.error("שגיאה בטעינת חוות דעת:", error);
          }

        })
      );
      setReviews(reviewsWithNames);
      console.log('reviewsWithNames:', reviewsWithNames);
      setReviews(reviewsWithNames);
    };
    fetchReviews();
    console.log(localStorage.getItem('name'));

  }, [product]);



  if (!product) {
    return <div>טוען מוצר...</div>;
  }
  const addCart = (product: ProductModel) => {
    dispatch(addItem(product));
    dispatch(setMessage({ type: "success", text: `!נוסף לסל'${product.name}'המוצר` }));
  }
  return <div className="ProductDetails">
    <h2>{product.name}</h2>
    <img src={product.image} alt={product.name} className="product-img" />
    <p><strong>מחיר:</strong> ${product.price}</p>

    <button onClick={() => addCart(product)} className="btn add-to-cart-btn" >🛒 הוסף לסל</button>
    {!userSlice.userDetails.isAdmin && (<button className="btn add-review-btn" onClick={() => navigate('addReview')} >➕ הוסף חוות דעת</button>)}
    <Outlet></Outlet>
    <div className="reviews-section">
      <h3>חוות דעת</h3>
      {reviews.length === 0 ? (
        <p>אין עדיין חוות דעת</p>
      ) : (
        reviews.map((review, index) => (
          <div className="review-card" key={`${review.id}-${review.user_id}-${index}`}>
            <p><strong>{review.userName}:</strong> {review.comment}</p>
            {review.userName == userSlice.userDetails.name && (<button onClick={() => daleteReview(review.id)} className="btn delete-review-btn" >🗑️ מחק</button>)}
          </div>
        ))
      )}
    </div>
  </div>
}

export default ProductDetails;
