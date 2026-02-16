import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todo_list: []
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.todo_list.push(action.payload);
      },
      prepare: (text) => ({
        payload: {
          id: nanoid(),
          text,
          completed: false
        }
      })
    },

    deleteTodo: (state, action) => {
      state.todo_list = state.todo_list.filter(
        (todo) => todo.id !== action.payload
      );
    },

    updateTodo: (state, action) => {
      state.todo_list = state.todo_list.map((todo) =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text }
          : todo
      );
    },

    toggleTodo: (state, action) => {
      state.todo_list = state.todo_list.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    }
  }
});

export const { addTodo, deleteTodo, updateTodo, toggleTodo } =
  todoSlice.actions;

export default todoSlice.reducer;
