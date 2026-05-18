import { createSlice } from "@reduxjs/toolkit";

export let counterSlice = createSlice({
  name: "counter",
  initialState: {
    count: 0
  },
  reducers: {
    increment: (state, reqData) => {
      // reqData = payload
      state.count += 1
    },

    dicrement: (state) => {
      state.count -= 1
    }

  }
})

export const {increment,dicrement} = counterSlice.actions
export default counterSlice.reducer