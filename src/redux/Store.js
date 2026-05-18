import { configureStore } from "@reduxjs/toolkit";
import  counterSlice  from "./CounterSlice";
import  CartSlice  from "./CartSlice";


export let store = configureStore({
  // configureStore = used TO connect slice
  reducer :{
    counterStore : counterSlice,
    cartStore : CartSlice
  }
})