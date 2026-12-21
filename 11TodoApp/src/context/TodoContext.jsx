
import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useCallback
} from "react";

import { todoService } from "../services/TodoServices";

const TodoContext = createContext(null);

const initialState = {
  todos: [],
  loading: false,
  error: null
};

const todoReducer = (state, action) => {
  switch (action.type) {

    case "FETCH_START":
      return {
        ...state,
        loading: true,
        error: null
      };

    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        todos: action.payload
      };

    case "FETCH_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    case "CLEAR_ERROR":
      return {
        ...state,
        error: null
      };

    default:
      return state;
  }
};

export const TodoProvider = ({ children }) => {

  const [state, dispatch] = useReducer(
    todoReducer,
    initialState
  );

  // GET ALL TODOS
  const fetchTodos = useCallback(async (params = {
    query: "reactjs",
    complete: false
  }) => {

    try {
      dispatch({ type: "FETCH_START" });

      const response = await todoService.getAllTodos(params);

      // Adjust this normalization after inspecting
      // the actual GET response in the browser console.
      const todos = Array.isArray(response.data)
        ? response.datas
        : response.data?.data ?? [];

      dispatch({
        type: "FETCH_SUCCESS",
        payload: todos
      });

    } catch (error) {

      dispatch({
        type: "FETCH_ERROR",
        payload: error.message
      });

    }

  }, []);

  // CREATE TODO
  const addTodo = async (todoData) => {
    try {
      await todoService.createTodo(todoData);
      await fetchTodos();
      return true;
    } catch (error) {
      dispatch({
        type: "FETCH_ERROR",
        payload: error.message
      });
      return false;
    }
  };

  // UPDATE TODO
  const editTodo = async (id, todoData) => {
    try {
      await todoService.updateTodo(id, todoData);
      await fetchTodos();
      return true;
    } catch (error) {
      dispatch({
        type: "FETCH_ERROR",
        payload: error.message
      });
      return false;
    }
  };

  // DELETE TODO
  const removeTodo = async (id) => {
    try {
      await todoService.deleteTodo(id);
      await fetchTodos();
      return true;
    } catch (error) {
      dispatch({
        type: "FETCH_ERROR",
        payload: error.message
      });
      return false;
    }
  };

  // GET SINGLE TODO FROM CURRENT LIST
  const getTodoById = (id) => {
    return state.todos.find(
      todo => todo._id === id || todo.id === id
    );
  };

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const value = {
    todos: state.todos,
    loading: state.loading,
    error: state.error,
    fetchTodos,
    addTodo,
    editTodo,
    removeTodo,
    getTodoById
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error(
      "useTodos must be used inside TodoProvider"
    );
  }

  return context;
};
