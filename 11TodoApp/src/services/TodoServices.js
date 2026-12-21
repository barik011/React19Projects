import axiosInstance from "../config/axiosInstance";

const TODO_ENDPOINT = "/todos";

export const todoService = {

  // GET: Fetch all todos
  getAllTodos: async (params = {}) => {
    const response = await axiosInstance.get(
      TODO_ENDPOINT,
      { params }
    );

    return response.data;
  },

  // GET: Fetch individual todo
  getTodoById: async (id) => {
    const response = await axiosInstance.get(
      `${TODO_ENDPOINT}/${id}`
    );

    return response.data;
  },

  // POST: Create todo
  createTodo: async (todoData) => {
    const response = await axiosInstance.post(
      `${TODO_ENDPOINT}/`,
      todoData
    );

    return response.data;
  },

  // PATCH: Update todo
  updateTodo: async (id, todoData) => {
    const response = await axiosInstance.patch(
      `${TODO_ENDPOINT}/${id}`,
      todoData
    );

    return response.data;
  },

  // DELETE: Delete todo
  deleteTodo: async (id) => {
    const response = await axiosInstance.delete(
      `${TODO_ENDPOINT}/${id}`
    );

    return response.data;
  }

};