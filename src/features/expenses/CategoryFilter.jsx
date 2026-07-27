import { useDispatch, useSelector } from "react-redux";
import { selectFilter, setFilter } from "./expensesSlice";
import { CATEGORIES } from "./categories";

export default function CategoryFilter() {
  const dispatch = useDispatch();
  const filter = useSelector(selectFilter);
  const options = ["All", ...CATEGORIES];

  return (
    <div className="filter-tabs" role="tablist" aria-label="Filter by category">
      {options.map((opt) => (
        <button
          key={opt}
          role="tab"
          aria-selected={filter === opt}
          className={`filter-tab ${filter === opt ? "filter-tab--active" : ""}`}
          onClick={() => dispatch(setFilter(opt))}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
