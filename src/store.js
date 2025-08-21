import { configureStore } from '@reduxjs/toolkit'
import  increment  from './component/slice.js/counterSlice'




export default configureStore({
  reducer: {
    counter: increment,
  },
})