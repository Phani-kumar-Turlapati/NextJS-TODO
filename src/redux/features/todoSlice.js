import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: {
    items: [],
    currentUserId: null
  },
  reducers: {
    addTodo: (state, action) => {
      state.items.push(action.payload);
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter(t => t.id !== action.payload);
    },
    setTodos: (state, action) => {
      state.items = action.payload;
    },
    setCurrentUser: (state, action) => {
      state.currentUserId = action.payload;
    }
  }
});

export const { addTodo, toggleTodo, deleteTodo, setTodos, setCurrentUser } = todoSlice.actions;
export default todoSlice.reducer;



