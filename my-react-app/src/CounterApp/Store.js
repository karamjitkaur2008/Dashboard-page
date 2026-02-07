// import { configureStore } from "@reduxjs/toolkit";
// import counterReducer from "../Fetures/Counter/counterSlice";
// export const store = configureStore({
//   reducer: {
//     counter: counterReducer,
//   },
// })

import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../Features/todos/todoSlice";

export const store = configureStore({
  reducer: {
    todo: todoReducer,
  },
});
export default store;
