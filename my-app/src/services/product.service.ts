import axios from "axios";
import { LoginModel } from "../models/LoginModel";
import { ProductModel } from "../models/ProductModel";

export function GetProductList() {
    return axios.get(`http://localhost:3000/products`)
}
export function DeleteProduct(id: any) {
    return axios.delete(`http://localhost:3000/products/${id}`)
}
export function PostNewProduct(product: ProductModel) {
    return axios.post(`http://localhost:3000/products`, product)
}

export function GetProductName(name: string) {
    return axios.get(`http://localhost:3000/products?name=${name}`)
}
export function GetProductsByMaxPrice(maxPrice: string) {
    return axios.get(`http://localhost:3000/products?price_lte=${maxPrice}`);
}

export function GetProductNameOrByMaxPrice(name: string, maxPrice: string) {
    return axios.get(`http://localhost:3000/products?price_lte=${maxPrice}&name_like=${name}`);
}
