import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IInitialState } from "./permissionTypes";

const initialState: IInitialState = {
  activeOrganizationId: null,
};

const permissionSlice = createSlice({
  name: "permission",
  initialState,
  reducers: {
    setActiveOrganization: (state, action: PayloadAction<string | null>) => {
      state.activeOrganizationId = action.payload;
    },
  },
});

export const { setActiveOrganization } = permissionSlice.actions;
export default permissionSlice.reducer;
