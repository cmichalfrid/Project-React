import React from 'react';
import '../LoginForm/LoginForm.scss'; // משתמשים באותו SCSS כמו login
import { useFormik } from 'formik';
import * as yup from 'yup';
import { LoginModel } from '../../models/LoginModel';
import { GetUsers, PostNewUser } from '../../services/user.service';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setMessage } from '../../redux/slices/massageSlice';

const SignUpForm = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch()
  const signUp = async (values: LoginModel) => {
    debugger
    GetUsers().then(async (data: any) => {
      const users = data.data;
      const user = users.find((u: LoginModel) => u.email === values.email);
      if (!user) {
        await PostNewUser(values)
        dispatch(setMessage({ type: "success", text: "נרשמת בהצלחה" }));
        navigate('/login')
      }
      else {
        dispatch(setMessage({ type: "error", text: "המשתמש קיים במערכת" }));

      }
    })
  };

  const myForm = useFormik({
    initialValues: new LoginModel(),
    onSubmit: signUp,
    validationSchema: yup.object().shape({
      name: yup.string().required('שדה חובה'),
      email: yup.string().email('כתובת מייל שגויה').required('שדה חובה'),
      phone: yup.string().required('שדה חובה').matches(/^\d{10}$/, 'מספר טלפון לא תקין'),
      password: yup
        .string()
        .required('שדה חובה')
        .min(8, 'הסיסמה צריכה להכיל לפחות 8 תווים')
        .matches(/[a-z]/, 'הסיסמה חייבת לכלול אות קטנה באנגלית')
        .matches(/[A-Z]/, 'הסיסמה חייבת לכלול אות גדולה באנגלית')
        .matches(/[0-9]/, 'הסיסמה חייבת לכלול לפחות ספרה אחת')
        .matches(/[@$!%*?&]/, 'הסיסמה חייבת לכלול לפחות תו מיוחד (@$!%*?&)'),

    }),
  });

  return <div className='SignUpForm'>
    <div className="login-wrapper">
      <form className="login-form" onSubmit={myForm.handleSubmit}>
        <h2 className="login-title">Sign Up</h2>

        <div className="form-group">
          <label htmlFor="name">name</label>
          <input
            type="text"
            id="name"
            name="name"
            onChange={myForm.handleChange}
            className="form-input"
          />
          {myForm.errors.name && <small className="form-error">{myForm.errors.name}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="email">email</label>
          <input
            type="text"
            id="email"
            name="email"
            onChange={myForm.handleChange}
            className="form-input"
          />
          {myForm.errors.email && <small className="form-error">{myForm.errors.email}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">phone</label>
          <input
            type="text"
            id="phone"
            name="phone"
            onChange={myForm.handleChange}
            className="form-input"
          />
          {myForm.errors.phone && <small className="form-error">{myForm.errors.phone}</small>}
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

        <button type="submit" className="btn-primary">Sign up</button>
      </form>
    </div>
  </div>

};

export default SignUpForm;
