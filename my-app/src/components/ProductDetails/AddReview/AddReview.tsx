import React, { FC, useState } from 'react';
import './AddReview.scss';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { LoginModel } from '../../../models/LoginModel';
import { ReviewsModel } from '../../../models/ReviewsModel';
import { PostNewReview } from '../../../services/reviews.service';
import { useDispatch } from 'react-redux';
import { setMessage } from '../../../redux/slices/massageSlice';

interface AddReviewProps { }

const AddReview: FC<AddReviewProps> = () => {
  const user = useSelector((allStore: any) => allStore.userSlice?.userDetails);
  const product = useSelector((allStore: any) => allStore.productSlice?.productDetails);
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const handleSubmit = () => {
    const newReview: ReviewsModel = { id: 0, user_id: user.id, product_id: product.id, comment: comment, rating: rating, userName: user.name };
    PostNewReview(newReview).then()
    dispatch(setMessage({ type: "success", text: "ההמלצה נוספה בהצלחה" }));
    navigate('..');
  }
  return <div className="AddReview">
    <h2>📝 הוספת חוות דעת</h2>

    <label>שם</label>
    <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="הכנס את שמך"
    />

    <label>המלצה</label>
    <textarea
      value={comment}
      onChange={(e) => setComment(e.target.value)}
      placeholder="כתוב כאן את דעתך על המוצר..."
    />

    <label>דירוג</label>
    <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
      {[5, 4, 3, 2, 1].map((num) => (
        <option key={num} value={num}>
          {'⭐'.repeat(num)} ({num})
        </option>
      ))}
    </select>

    <button onClick={handleSubmit}>שלח חוות דעת</button>
  </div>
}

export default AddReview;
