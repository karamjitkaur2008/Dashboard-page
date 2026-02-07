// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   todos: [],
// };

// const todoSlice = createSlice({
//   name: "todo",
//   initialState,
//   reducers: {
//     addTodo: (state, action) => {
//       state.todos.push({
//         id: Date.now(),
//         text: action.payload,
        
//       });
//     },

//     deleteTodo: (state, action) => {
//       state.todos = state.todos.filter(
//         (todo) => todo.id !== action.payload
//       );
//     },

//     toggleTodo: (state, action) => {
//       const todo = state.todos.find(
//         (t) => t.id === action.payload
//       );
//       if (todo) todo.completed = !todo.completed;
//     },

//     editTodo: (state, action) => {
//       const { id, text } = action.payload;
//       const todo = state.todos.find((t) => t.id === id);
//       if (todo) todo.text = text;
//     },
//   },
// });

// export const { addTodo, deleteTodo, toggleTodo, editTodo } =
//   todoSlice.actions;

// export default todoSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todos: [],
  theme: "light",
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push({
        id: Date.now(),
        text: action.payload.text,
        category: action.payload.category,
        dueDate: action.payload.dueDate,
        completed: false,
      });
    },

    editTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.todos.find((t) => t.id === id);
      if (todo) todo.text = text;
    },

    toggleTodo: (state, action) => {
      const todo = state.todos.find((t) => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },

    markAllCompleted: (state) => {
      state.todos.forEach((todo) => (todo.completed = true));
    },

    deleteTodo: (state, action) => {
      state.todos = state.todos.filter(
        (todo) => todo.id !== action.payload
      );
    },

    deleteCompleted: (state) => {
      state.todos = state.todos.filter((todo) => !todo.completed);
    },

    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
  },
});

export const {
  addTodo,
  editTodo,
  toggleTodo,
  markAllCompleted,
  deleteTodo,
  deleteCompleted,
  toggleTheme,
} = todoSlice.actions;

export default todoSlice.reducer;

