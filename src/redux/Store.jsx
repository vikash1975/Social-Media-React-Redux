import { configureStore } from "@reduxjs/toolkit"
import postsReducer from "./PostSlice";
const Store = configureStore({
    reducer:{
        posts:postsReducer,
    },
}) 
  


export default Store;