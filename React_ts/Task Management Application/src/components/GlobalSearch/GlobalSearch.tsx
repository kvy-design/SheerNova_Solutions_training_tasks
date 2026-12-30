import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import data from "../../data/data.json";
import assignees from "../../data/assignees";
import type { Task } from "../../components/Types/task";
import { highlightSearchTerm } from "highlight-search-term";
import SearchResult from "./SearchReasult";

const tabs = ["All", "Tasks", "Users"] as const;

type Tab = (typeof tabs)[number];

export default function GlobalSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("All");
  const searchRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();

  const tasks = data.tasks as Task[];

  const search = query.toLowerCase().trim();
  const filteredTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search) ||
      task.status.toLowerCase().includes(search) ||
      task.priority.toLowerCase().includes(search) ||
      `TP-${task.id}`.toLowerCase().includes(search),
  );

  const filteredUsers = assignees.filter(
    (user) =>
      user.name.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search),
  );

  function handleSelectTask(id: number) {
    navigate(`/tasks/${id}`);
    setQuery("");
    setOpen(false);
  }

  useEffect(() => {
    highlightSearchTerm({
      search: query,
      selector: ".search-result",
    });
    function handleClickOutside(event: MouseEvent) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [query, tab]);

  return (
    <div ref={searchRef} className="relative w-full min-w-0">
      <div className="border border-gray-200 flex w-full min-w-0 rounded-lg items-center focus-within:border-blue-600 px-3">
        <svg
          width={20}
          height={20}
          className="text-slate-900 dark:text-white"
          fill="currentColor"
          viewBox="0 0 640 640"
        >
          <path d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z" />
        </svg>

        <input
          type="text"
          value={query}
          placeholder="Search tasks, users..."
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          className="p-2 outline-none flex-1 min-w-0 w-full bg-transparent dark:text-white"
        />
      </div>

      {open && (
        <div className="absolute top-12 right-0 z-30 w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-600 rounded-xl shadow-lg">
          <div className="flex gap-2 px-4 py-2 border-b border-gray-200 dark:border-slate-700">
            {tabs.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={`px-4 py-2 rounded-md text-sm ${
                  tab === item
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 dark:text-gray-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="max-h-80 overflow-y-auto">
            {(tab === "All" || tab === "Tasks") &&
              filteredTasks.map((task) => (
                <SearchResult
                  key={`task-${task.id}`}
                  title={task.title}
                  description={`TP-${task.id} • ${task.status} • ${task.priority}`}
                  onClick={() => handleSelectTask(task.id)}
                />
              ))}

            {(tab === "All" || tab === "Users") &&
              filteredUsers.map((user) => (
                <SearchResult
                  key={`user-${user.id}`}
                  title={user.name}
                  description={user.email}
                  onClick={() => handleSelectTask(user.id)}
                />
              ))}

            {((tab === "Tasks" && filteredTasks.length === 0) ||
              (tab === "Users" && filteredUsers.length === 0) ||
              (tab === "All" &&
                filteredTasks.length === 0 &&
                filteredUsers.length === 0)) && (
              <p className="text-center text-sm text-gray-500 py-6">
                No results found
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
