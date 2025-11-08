import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  matches: [],
};

const matchSlice = createSlice({
  name: "match",
  initialState,
  reducers: {
    addMatch: (state, action) => {
      state.matches = [...state.matches, action.payload];
    },

    updateMatch: (state, action) => {
      const { index, value } = action.payload;
      state.matches = state.matches.map((match) =>
        match.index === index ? { ...match, value } : match
      );
    },

    resetMatches: (state) => {
      state.matches = [];
    },
  },
});

export const { addMatch, updateMatch, resetMatches } = matchSlice.actions;
export default matchSlice.reducer;
