import axios from "axios";
import { LoginModel } from "../models/LoginModel";

export function GetUsers() {
    return axios.get(`http://localhost:3000/users`)
}
export function GetUserById(id: number) {
    return axios.get(`http://localhost:3000/users/${id}`)
}
export function PostNewUser(user: LoginModel) {
    return axios.post(`http://localhost:3000/users`, user)
}
export function PutUser(user: any, id: number) {
    return axios.patch(`http://localhost:3000/users/${id}`, user)
}
