import { configureStore } from "@reduxjs/toolkit";
import sidebarReducer from "../slice/sidebarSlice";
import printerReducer from "../slice/printerSlice";

const store = configureStore({
  reducer: {
    sidebar: sidebarReducer,
    printers: printerReducer,
  },
});

export default store;
