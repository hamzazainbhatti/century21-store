import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { count: 0 },
  reducers: {
    incrementBy(current, action) {
      current.count = current.count + action.payload;
    },
  },
});

export const { incrementBy } = counterSlice.actions;
export default counterSlice.reducer;
