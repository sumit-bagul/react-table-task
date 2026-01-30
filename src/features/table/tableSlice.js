import { createSlice } from "@reduxjs/toolkit";
import { users } from "../../data";

const tableSlice = createSlice({
  name: "table",
  initialState: users,
  reducers: {
    addRow: (state, action) => {
      state.unshift({ id: Date.now(), ...action.payload });
    },

    deleteRow: (state, action) => {
      return state.filter(row => row.id !== action.payload);
    },

    updateRow: (state, action) => {
      const index = state.findIndex(r => r.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
  },
});

export const { addRow, deleteRow, updateRow } = tableSlice.actions;
export default tableSlice.reducer;
