import { configureStore } from "@reduxjs/toolkit";
import matchSlice from "./feature/matchSlice";

const store = configureStore({
  reducer: {
    matches: matchSlice,
  },
});

export default store;
