import axios from "axios";
import { ReviewsModel } from "../models/ReviewsModel";

export function GetReviews(id: number) {
    return axios.get(`http://localhost:3000/reviews?product_id=${id}`)
}
export function DeleteReview(id: any) {
    return axios.delete(`http://localhost:3000/reviews/${id}`)
}
export function PostNewReview(review: ReviewsModel) {
    return axios.post(`http://localhost:3000/reviews`, review)
}
