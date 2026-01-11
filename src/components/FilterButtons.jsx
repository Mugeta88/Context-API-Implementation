import { useFilter } from "../contexts/FilterContext";

export default function FilterButtons() {
  const { filter, setFilter } = useFilter();

  return (
    <div>
      {["all", "active", "completed"].map(type => (
        <button
          key={type}
          onClick={() => setFilter(type)}
          disabled={filter === type}
        >
          {type}
        </button>
      ))}
    </div>
  );
}