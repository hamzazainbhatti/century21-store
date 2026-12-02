import { configureStore } from "@reduxjs/toolkit";

import modalReducer from "./modal/modalSlice";
import sidebarReducer from "./sidebar/sidebarSlice";

export const store = configureStore({
  reducer: {
    modal: modalReducer,
    sidebar: sidebarReducer,
  },
});
