import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { LoginModel } from "../../models/LoginModel";



const storedUser = localStorage.getItem("userDetails");
const initialUserDetails = storedUser ? JSON.parse(storedUser) : new LoginModel();

export const userSlice = createSlice({
    name: 'userSlice',
    initialState: { userDetails: initialUserDetails, userList: [] },
    reducers: {
        userLogin: (state, action: PayloadAction<LoginModel>) => {
            state.userDetails = action.payload
        },
        userLogout: (state: any) => {
            debugger
            state.userDetails = null
            localStorage.removeItem("userDetails");
        }
    }
})

export const { userLogin, userLogout } = userSlice.actions
export default userSlice.reducer