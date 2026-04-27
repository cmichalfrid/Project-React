import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductModel } from "../../models/ProductModel";



const storedProduct = localStorage.getItem("productDetails");
const initialProductDetails = storedProduct ? JSON.parse(storedProduct) : new ProductModel();

export const productSlice = createSlice({
    name: 'productSlice',
    initialState: { productDetails: initialProductDetails, ProductList: [] },
    reducers: {
        productDetails: (state, action: PayloadAction<ProductModel>) => {
            state.productDetails = action.payload
        }
    }
})

export const { productDetails } = productSlice.actions
export default productSlice.reducer