import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TodoType } from "../@types/TodoType";

const initialState: TodoType[] = [];

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    createTodo: (state, action: PayloadAction<string>) => {
      const maxId = state.length > 0 ? Math.max(...state.map((todo) => todo.id)) : 0;

      state.push({
        id: maxId + 1,
        title: action.payload,
        completed: false,
      });
    },

    deleteTodo: (state, action: PayloadAction<number>) => {
      const index = state.findIndex((todo) => todo.id === action.payload);
      if (index !== -1) state.splice(index, 1);
    },

    updateTodo: (state, action: PayloadAction<TodoType>) => {
      const todo = state.find((todo) => todo.id === action.payload.id);
      if (todo) {
        todo.title = action.payload.title;
        todo.completed = action.payload.completed;
      }
    },

    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
  },
});

export const { createTodo, deleteTodo, updateTodo, toggleTodo } =
  todoSlice.actions;

export default todoSlice.reducer;
