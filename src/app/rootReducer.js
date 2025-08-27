import authSlice from "@/features/auth/authSlice";
import { combineReducers } from "@reduxjs/toolkit";

export const rootReducer = combineReducers({
  auth: authSlice,
});

export default rootReducer;
