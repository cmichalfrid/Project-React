import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface MessageState {
  type: "success" | "error" | "";
  text: string;
}

const initialState: MessageState = {
  type: "",
  text: "",
};

export const messageSlice = createSlice({
  name: "message",
  initialState,
  reducers: {
    setMessage: (state, action: PayloadAction<MessageState>) => {
      state.type = action.payload.type;
      state.text = action.payload.text;
    },
    clearMessage: (state) => {
      state.type = "";
      state.text = "";
    },
  },
});

export const { setMessage, clearMessage } = messageSlice.actions;
export default messageSlice.reducer;
