import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import data from "../../data/data.json";
import type { Task } from "../../components/Types/task";

type TaskStatus = "To Do" | "In Progress" | "Completed";

const columns: TaskStatus[] = ["To Do", "In Progress", "Completed"];

export default function Board() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [draggedId, setDraggedId] = useState<number | null>(null);
  const navigate = useNavigate();

  const workstreamColors: Record<string, string> = {
    "Billing & Webhook Pipeline":
      "bg-blue-100 text-blue-700 dark:bg-[#0E3040] dark:text-[#B9DCE8]",
    Authentication:
      "bg-purple-100 text-purple-700 dark:bg-[#464857] dark:text-[#D1D2E0]",
    Dashboard:
      "bg-pink-100 text-pink-700 dark:bg-[#594657] dark:text-[#F0DCEB]",
    "Task Management":
      "bg-indigo-100 text-indigo-700 dark:bg-[#365B50] dark:text-[#D1E9DC]",
    "UI & Design":
      "bg-teal-100 text-teal-700 dark:bg-[#2B5748] dark:text-[#B8D8C6]",
    "Testing / QA":
      "bg-amber-100 text-amber-700 dark:bg-[#4A4038] dark:text-[#E5D5C5]",
    Forms:
      "bg-emerald-100 text-emerald-700 dark:bg-[#526B61] dark:text-[#D9E9DF]",
    "Data Persistence":
      "bg-rose-100 text-rose-700 dark:bg-[#765B50] dark:text-[#F2DED1]",
    Routing: "bg-cyan-100 text-cyan-700 dark:bg-[#2F5689] dark:text-[#D0E3FF]",
    Performance:
      "bg-orange-100 text-orange-700 dark:bg-[#131359] dark:text-[#D0D0FF]",
  };

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks === null) {
      localStorage.setItem("tasks", JSON.stringify(data.tasks));
      setTasks(data.tasks as Task[]);
    } else {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  const handleStatusChange = (id: number, status: TaskStatus) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id && task.status !== status
        ? ({ ...task, status, updatedAt: new Date().toISOString() } as Task)
        : task,
    );

    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  return (
    <div className="w-full h-full min-h-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col overflow-hidden">
      <div className="mt-3">
        <h1 className="font-semibold text-2xl sm:text-3xl lg:text-4xl">
          Kanban Board
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-300">
          Drag a task to another column, or use its dropdown, to change its
          status
        </p>
      </div>

      <div className="grid flex-1 min-h-0 overflow-y-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 sm:mt-6 pb-6">
        {columns.map((column) => {
          const columnTasks = tasks.filter((task) => task.status === column);

          return (
            <div
              key={column}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (draggedId !== null) {
                  handleStatusChange(draggedId, column);
                  setDraggedId(null);
                }
              }}
              className="min-w-0 bg-white dark:bg-slate-800 border border-gray-200 dark:border-black rounded-xl py-2 px-3 sm:px-4 shadow-sm"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-lg dark:text-white">{column}</h2>
                <span className="text-sm text-gray-500 dark:text-white">
                  {columnTasks.length}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {columnTasks.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", String(task.id));
                      setDraggedId(task.id);
                    }}
                    onDragEnd={() => setDraggedId(null)}
                    className={`border border-gray-200 dark:border-gray-900  shadow-sm py-3 px-3 sm:px-4 rounded-xl ${workstreamColors[task.workstream] || "bg-white"} cursor-grab`}
                  >
                    <h4 className="my-2 text-center text-md font-medium line-clamp-2 break-words">
                      {task.workstream}
                    </h4>
                    <div className="flex flex-wrap justify-between items-center gap-2">
                      <span className="text-sm text-indigo-500 dark:text-[#AEBBFF] font-medium">
                        TP-{task.id}
                      </span>
                      <span className="text-xs px-3 py-1 bg-amber-200 dark:bg-gray-600 dark:text-white rounded-lg">
                        {task.priority}
                      </span>
                    </div>

                    <p className="mt-2 text-sm font-medium text-slate-700 dark:text-white line-clamp-2 break-words">
                      {task.title}
                    </p>

                    <div className="flex flex-wrap justify-between items-center gap-x-3 gap-y-1 mt-3 text-xs text-gray-500 dark:text-gray-300">
                      <span>{task.assignee?.name}</span>
                      <span>{task.dueDate}</span>
                    </div>

                    <div className="flex justify-between items-center gap-2 mt-3">
                      <select
                        value={task.status}
                        onChange={(e) =>
                          handleStatusChange(
                            task.id,
                            e.target.value as TaskStatus,
                          )
                        }
                        className="min-w-0 flex-1 sm:flex-none px-3 py-2 sm:py-1 text-sm rounded-sm border border-gray-500 dark:border-slate-600 bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-300"
                      >
                        <option value="To Do">To Do</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => navigate("/new", { state: { task } })}
                        className="shrink-0 py-2 px-3 text-sm font-semibold text-blue-700 dark:text-blue-400 border border-white dark:border-slate-800 rounded-md hover:border-blue-300"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ))}

                {columnTasks.length === 0 && (
                  <p className="text-center text-gray-500 py-4 md:py-8">
                    No tasks found.
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
