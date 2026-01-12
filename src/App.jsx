import { useTheme } from "./contexts/ThemeContext";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import FilterButtons from "./components/FilterButtons";
import ThemeToggleButton from "./components/ThemeToggleButton";

export default function App() {
  const { theme } = useTheme();

  return (
    <div className={`app ${theme}`}>
      <ThemeToggleButton />
      <h1>Todo App (Context API)</h1>
      <TodoInput />
      <FilterButtons />
      <TodoList />
    </div>
  );
}