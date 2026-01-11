import { createContext, useContext, useReducer, useEffect } from "react";

const TodoContext = createContext();

const initialState = JSON.parse(localStorage.getItem("todos")) || [];

function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [
        ...state,
        { id: Date.now(), text: action.payload, completed: false }
      ];
    case "TOGGLE_TODO":
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    case "DELETE_TODO":
      return state.filter(todo => todo.id !== action.payload);
    case "EDIT_TODO":
      return state.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text }
          : todo
      );
    case "CLEAR_COMPLETED":
      return state.filter(todo => !todo.completed);
    default:
      return state;
  }
}

export function TodoProvider({ children }) {
  const [todos, dispatch] = useReducer(todoReducer, initialState);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = text => dispatch({ type: "ADD_TODO", payload: text });
  const toggleTodo = id => dispatch({ type: "TOGGLE_TODO", payload: id });
  const deleteTodo = id => dispatch({ type: "DELETE_TODO", payload: id });
  const editTodo = (id, text) =>
    dispatch({ type: "EDIT_TODO", payload: { id, text } });
  const clearCompleted = () => dispatch({ type: "CLEAR_COMPLETED" });

  return (
    <TodoContext.Provider
      value={{ todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export const useTodos = () => useContext(TodoContext);