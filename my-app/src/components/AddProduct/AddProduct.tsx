import React, { FC } from 'react';
import './AddProduct.scss';
import { ProductModel } from '../../models/ProductModel';
import { GetProductList, PostNewProduct } from '../../services/product.service';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { setMessage } from '../../redux/slices/massageSlice';

interface AddProductProps { }

const AddProduct: FC<AddProductProps> = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();


  const newProduct = async (values: ProductModel) => {

    GetProductList().then(async (data: any) => {
      const products = data.data;
      const product = products.find((u: ProductModel) => u.id === values.id);
      if (product) {
        dispatch(setMessage({ type: "error", text: "קוד מוצר קיים במערכת" }));
      }
      else if (!product) {
        await PostNewProduct(values).then(async (data: any) => {
          navigate('/navbar/home'); dispatch(setMessage({ type: "success", text: "המוצר נוסף בהצלחה" }));
          ;
        })
      }
    })

  }
  const myForm = useFormik({
    initialValues: new ProductModel(),
    onSubmit: newProduct,
    validationSchema: yup.object().shape({
      id: yup.string().required('שדה חובה'),
      name: yup.string().required('שדה חובה'),
      image: yup.string().required('שדה חובה'),
      price: yup.string().required('שדה חובה')

    }),
  });
  return <div className="AddProduct">
    <form className="add-product-form"
      onSubmit={myForm.handleSubmit}   >
      <h2>הוספת מוצר חדש</h2>

      <label>קוד המוצר</label>
      <input type="text" name="id" onChange={myForm.handleChange} />

      <label>שם מוצר</label>
      <textarea name="name" onChange={myForm.handleChange} />

      <label>קישור לתמונה</label>
      <input type="text" name="image" onChange={myForm.handleChange} />

      <label>מחיר</label>
      <input type="number" name="price" onChange={myForm.handleChange} />

      <button type="submit">➕ הוסף מוצר</button>
    </form>

  </div>
}

export default AddProduct;
