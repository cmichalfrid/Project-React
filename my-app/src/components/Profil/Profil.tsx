import React, { FC, useState } from 'react';
import './Profil.scss';
import { useSelector } from 'react-redux';
import { PutUser } from '../../services/user.service';
import { useDispatch } from 'react-redux';
import { setMessage } from '../../redux/slices/massageSlice';

interface ProfilProps { }

const Profil: FC<ProfilProps> = () => {
  const dispatch = useDispatch()
  const userSlice = useSelector((allStore: any) => allStore.userSlice);
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState({ name: userSlice.userDetails.name, email: userSlice.userDetails.email, phone: userSlice.userDetails.phone });
  const handleSave = () => {
    const user = userSlice.userDetails;
    const Changes =
      formData.name !== user.name ||
      formData.email !== user.email ||
      formData.phone !== user.phone;
    if (Changes) {
      PutUser(formData, user.id).then();
      dispatch(setMessage({ type: "success", text: "השינויים נשמרו בהצלחה" }));
    }
    else if (!Changes) {
      dispatch(setMessage({ type: "success", text: "השינויים נשמרו בהצלחה" }));
    }
  }
  return <div className="Profil">
    <div className="profile-card">
      <img alt="User Profile" className="profile-image" />
      <div className="profile-info">
        {!isEditMode ? (
          <>
            <p>name: {userSlice.userDetails.name}</p>
            <p>email: {userSlice.userDetails.email}</p>
            <p>phone: {userSlice.userDetails.phone}</p>
            <button onClick={() => setIsEditMode(true)}>✏️ ערוך פרופיל</button>
          </>
        ) : (
          <>
            <input
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
            <input
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
            />
            <input
              value={formData.phone}
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
            />
            <button onClick={handleSave}>💾 שמור</button>
          </>
        )}
      </div>
    </div>
  </div>
}

export default Profil;
