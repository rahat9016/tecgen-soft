import { createSlice } from "@reduxjs/toolkit";
import { IInitialState } from "./authTypes";

const initialState: IInitialState = {
  loading: false,
  userInformation: {
    id: "",
    email: "",
    firstName: "",
    lastName: "",
    active: false,
  },
  data: [],
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    /** Clears the signed-in user. Use `useLogout` to end the session on the server too. */
    logoutUser: (state) => {
      state.userInformation = initialState.userInformation;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setUserInformation: (state, action) => {
      state.userInformation = {
        ...initialState.userInformation,
        ...action.payload,
      };
    },
    setUserId: (state, action) => {
      state.userInformation.id = action.payload;
    },
    setData: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const {
  setLoading,
  setUserInformation,
  setData,
  logoutUser,
  setUserId,
} = authSlice.actions;
export default authSlice.reducer;
