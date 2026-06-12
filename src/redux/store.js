import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlices";
import chatReducer from "./slices/chatSlices";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    chat: chatReducer,
  },
});
