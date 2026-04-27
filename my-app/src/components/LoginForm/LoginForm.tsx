import React from 'react';
import './LoginForm.scss';
import { useFormik } from 'formik';
import { LoginModel } from '../../models/LoginModel';
import * as yup from 'yup';
import { GetUsers } from '../../services/user.service';
import { Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { userLogin } from '../../redux/slices/userSlice';
import { setMessage } from '../../redux/slices/massageSlice';

function LoginForm() {

  const navigate = useNavigate();
  const myStore = useSelector((allStore) => allStore)
  const dispatch = useDispatch();

  console.log(myStore);

  const loginUser = async (values: { email: string; password: string }) => {
    GetUsers().then((data: any) => {
      const users = data.data;
      const user = users.find((u: LoginModel) => u.email === values.email);

      if (!user) {
        dispatch(setMessage({ type: "error", text: "המשתמש לא קיים במערכת" }));
      } else if (user.password !== values.password) {
        dispatch(setMessage({ type: "error", text: "הסיסמה שגויה" }));
      } else {
        debugger
        dispatch(setMessage({ type: "success", text: "ברוך הבא!" }));
        dispatch(userLogin({ name: user.name, email: user.email, phone: user.phone, password: user.password, isAdmin: user.isAdmin }))
        localStorage.setItem("userDetails", JSON.stringify(user)); // ✅ שמירה ב-localStorage

        navigate('/navbar/home')
      }
    });
  };

  const myForm = useFormik({
    initialValues: new LoginModel(),
    onSubmit: loginUser,
    validationSchema: yup.object().shape({
      email: yup.string().email('כתובת מייל שגויה').required('שדה חובה'),
      password: yup
        .string()
        .required('שדה חובה')
        .test('check-validation', 'מינימום תווים 2', (val) => !!val && val.length >= 2),
    }),
  });

  return (
    <div className="login-wrapper">
      <form className="login-form" onSubmit={myForm.handleSubmit}>
        <h2 className="login-title">Log in</h2>
        <div className="form-group">
          <label htmlFor="username">username</label>
          <input
            type="text"
            id="username"
            name="email"
            onChange={myForm.handleChange}
            className="form-input"
          />
          {myForm.errors.email && <small className="form-error">{myForm.errors.email}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="password">password</label>
          <input
            type="password"
            id="password"
            name="password"
            onChange={myForm.handleChange}
            className="form-input"
          />
          {myForm.errors.password && <small className="form-error">{myForm.errors.password}</small>}
        </div>

        <button type="submit" className="btn-primary">connect</button>

      </form>
      <div className="button-container">
        <button onClick={() => navigate('/signup')} type="button" className="btn-secondary">Sign up</button>
      </div>
    </div>
  );
}

export default LoginForm;
