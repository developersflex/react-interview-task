import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // Each item: { item, quantity, description, notes }
};

const jobsiteSlice = createSlice({
  name: 'jobsite',
  initialState,
  reducers: {
    setItems(state, action) {
      state.items = action.payload;
    },
    addOrUpdateItem(state, action) {
      const { item, quantity, description, notes } = action.payload;
      const idx = state.items.findIndex(i => i.item === item);
      if (idx !== -1) {
        state.items[idx] = { item, quantity, description, notes };
      } else {
        state.items.push({ item, quantity, description, notes });
      }
    },
  },
});

export const { setItems, addOrUpdateItem } = jobsiteSlice.actions;
export default jobsiteSlice.reducer;
