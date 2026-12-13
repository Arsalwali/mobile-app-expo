
import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    count: 0,
  },
  reducers: {
    increment: (state) => {
      state.count += 1;
    },
    decrement: (state) => {
      state.count -= 1;
    },
    addBy: (state, action) => {
      state.count += action.payload;
    },
  },
});

// Export actions
export const { increment, decrement, addBy } = counterSlice.actions;

// Export reducer
export default counterSlice.reducer;
