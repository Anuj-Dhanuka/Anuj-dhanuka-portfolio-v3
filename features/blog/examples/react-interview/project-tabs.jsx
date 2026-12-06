import { useRef, useState } from "react";

const TABS = [
  { id: "overview", label: "Overview", content: "Project summary." },
  { id: "work", label: "Work", content: "Selected implementation details." },
  { id: "results", label: "Results", content: "Measured outcomes and limits." },
];

export default function ProjectTabs() {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef([]);

  function selectAndFocus(index) {
    setSelected(index);
    tabRefs.current[index]?.focus();
  }

  function handleKeyDown(event, index) {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % TABS.length;
    if (event.key === "ArrowLeft") next = (index - 1 + TABS.length) % TABS.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = TABS.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    selectAndFocus(next);
  }

  return (
    <section aria-label="Project details">
      <div role="tablist" aria-label="Project sections">
        {TABS.map((tab, index) => (
          <button
            key={tab.id}
            ref={element => { tabRefs.current[index] = element; }}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-controls={`panel-${tab.id}`}
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={event => handleKeyDown(event, index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {TABS.map((tab, index) => (
        <div
          key={tab.id}
          id={`panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          tabIndex={0}
          hidden={selected !== index}
        >
          <p>{tab.content}</p>
        </div>
      ))}
    </section>
  );
}
