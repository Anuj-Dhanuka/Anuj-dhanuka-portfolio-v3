import { useState } from "react";

const TASKS = [
  { id: "a1", title: "Review the design", done: true },
  { id: "b2", title: "Build the header", done: false },
  { id: "c3", title: "Test keyboard navigation", done: false },
];

export default function TaskSearch() {
  const [query, setQuery] = useState("");
  const [incompleteOnly, setIncompleteOnly] = useState(false);

  const normalisedQuery = query.trim().toLocaleLowerCase();
  const visibleTasks = TASKS.filter(task => {
    const matchesText = task.title
      .toLocaleLowerCase()
      .includes(normalisedQuery);
    return matchesText && (!incompleteOnly || !task.done);
  });

  return (
    <section aria-labelledby="task-search-title">
      <h2 id="task-search-title">Tasks</h2>

      <label htmlFor="task-query">Search tasks</label>
      <input
        id="task-query"
        type="search"
        value={query}
        onChange={event => setQuery(event.target.value)}
      />

      <label>
        <input
          type="checkbox"
          checked={incompleteOnly}
          onChange={event => setIncompleteOnly(event.target.checked)}
        />
        Show incomplete only
      </label>

      {visibleTasks.length === 0 ? (
        <p>No tasks match these filters.</p>
      ) : (
        <ul>
          {visibleTasks.map(task => (
            <li key={task.id}>
              {task.title} {task.done ? "(done)" : "(incomplete)"}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
