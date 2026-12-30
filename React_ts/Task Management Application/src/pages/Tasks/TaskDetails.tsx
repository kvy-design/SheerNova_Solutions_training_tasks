
import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import type { Task } from "../../components/Types/task";
import ConfirmDelete from "../../components/ConfirmDelete";

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [subTaskTitle, setSubTaskTitle] = useState("");
  // null = dialog closed, "task" = delete the task, number = delete that subtask
  const [pending, setPending] = useState<number | "task" | null>(null);
  // the subtask being edited, or null
  const [editing, setEditing] = useState<{ id: number; title: string } | null>(null);
  const [tasks, setTasks] = useState<Task[]>(() =>
    JSON.parse(localStorage.getItem("tasks") || "[]"),
  );

  const details = tasks.find((task) => task.id === Number(id));
  if (!details) return <Navigate to="/tasks" replace />;

  const taskId = details.id;
  const subTasks = details.subTasks || [];
  const doneCount = subTasks.filter((sub) => sub.completed).length;

  function saveTasks(updated: Task[]) {
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  }

  function saveSubtasks(updated: typeof subTasks) {
    saveTasks(tasks.map((task) => (task.id === taskId ? { ...task, subTasks: updated } : task)));
  }

  function addSubtask() {
    const title = subTaskTitle.trim();
    if (!title) return;
    saveSubtasks([...subTasks, { id: Date.now(), title, completed: false }]);
    setSubTaskTitle("");
  }

  function toggleSubtask(subId: number) {
    saveSubtasks(subTasks.map((sub) => (sub.id === subId ? { ...sub, completed: !sub.completed } : sub)));
  }

  function saveEdit() {
    const title = editing?.title.trim();
    if (!editing || !title) return;
    saveSubtasks(subTasks.map((sub) => (sub.id === editing.id ? { ...sub, title } : sub)));
    setEditing(null);
  }

  function confirmDelete() {
    if (pending === "task") {
      saveTasks(tasks.filter((task) => task.id !== taskId));
      navigate("/tasks");
    } else {
      saveSubtasks(subTasks.filter((sub) => sub.id !== pending));
    }
    setPending(null);
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
        <div className="min-w-0 flex-1 basis-64">
          <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
            <span className="text-gray-500">TP-{details.id}</span>
            <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full">
              {details.status}
            </span>
            <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded-full">
              {details.priority}
            </span>
          </div>

          <h1 className="text-xl font-bold text-gray-800 dark:text-white [overflow-wrap:anywhere]">
            {details.title}
          </h1>
        </div>

        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => navigate("/new", { state: { task: details } })}
            className="px-3 py-1.5 border rounded-lg text-sm"
          >
            Edit Task
          </button>
          <button
            onClick={() => setPending("task")}
            className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 min-w-0 space-y-5">
          <div className="border border-slate-300 shadow-sm rounded-xl p-5 bg-white dark:bg-slate-900 dark:border-gray-700">
            <h2 className="font-semibold mb-3">Description</h2>
            <p className="text-sm text-gray-500 whitespace-pre-wrap [overflow-wrap:anywhere]">
              {details.description || "No description available."}
            </p>
          </div>

          <div className="border border-slate-200 dark:border-slate-700 shadow-sm rounded-xl p-5 bg-white dark:bg-slate-900">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold">Subtasks</h2>

              <span className="text-xs text-gray-500 dark:text-gray-400">
                {doneCount} / {subTasks.length} done
              </span>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={subTaskTitle}
                onChange={(e) => setSubTaskTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addSubtask()}
                placeholder="Add a subtask..."
                className="flex-1 min-w-0 px-3 py-2 text-sm rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-800 dark:text-white placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                onClick={addSubtask}
                className="px-5 py-2 text-sm font-medium rounded-lg border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 hover:bg-gray-100 dark:hover:bg-slate-600"
              >
                Add
              </button>
            </div>

            {subTasks.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                No subtasks yet. Add one above.
              </p>
            ) : (
              <ul className="mt-4 space-y-2">
                {subTasks.map((sub) => (
                  <li key={sub.id} className="flex flex-wrap items-center gap-2">
                    {editing?.id === sub.id ? (
                      <>
                        <input
                          autoFocus
                          aria-label="Subtask title"
                          value={editing.title}
                          onChange={(e) => setEditing({ id: sub.id, title: e.target.value })}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") saveEdit();
                            if (e.key === "Escape") setEditing(null);
                          }}
                          className="basis-full sm:basis-0 flex-1 min-w-0 px-3 py-2 text-sm rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-800 dark:text-white"
                        />
                        <button type="button" onClick={saveEdit} className="text-sm text-blue-600">
                          Save
                        </button>
                        <button type="button" onClick={() => setEditing(null)} className="text-sm text-gray-500">
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <label className="flex-1 min-w-0 flex items-center gap-3 px-3 py-2 rounded-lg border border-gray-200 dark:border-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={sub.completed}
                            onChange={() => toggleSubtask(sub.id)}
                          />
                          <span
                            className={`text-sm min-w-0 [overflow-wrap:anywhere] ${
                              sub.completed
                                ? "line-through text-gray-400"
                                : "text-gray-800 dark:text-white"
                            }`}
                          >
                            {sub.title}
                          </span>
                        </label>
                        <button
                          type="button"
                          onClick={() => setEditing({ id: sub.id, title: sub.title })}
                          className="text-sm text-blue-600"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setPending(sub.id)}
                          className="text-sm text-red-600"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right Section */}
        <div className="border border-slate-300 shadow-sm min-w-0 rounded-xl px-4 py-3 bg-white dark:bg-slate-900 dark:border-gray-700 h-fit">
          <h2 className="font-semibold mb-5">Task Metadata</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-8 gap-y-3 text-sm">
            <div className="flex justify-between items-center gap-2">
              <span className="text-gray-500">Assignee</span>
              <span className="flex gap-2 items-center min-w-0 [overflow-wrap:anywhere]">
                {details.assignee?.avatar && (
                  <img
                    className="w-12 h-12 shrink-0 rounded-full object-cover"
                    src={details.assignee.avatar}
                    alt=""
                  />
                )}
                {details.assignee?.name || "Unassigned"}
              </span>
            </div>

            <div className="flex justify-between items-center gap-2">
              <span className="text-gray-500">Due Date</span>
              <span className="text-right min-w-0 [overflow-wrap:anywhere]">{details.dueDate}</span>
            </div>

            <div className="flex justify-between items-center gap-2">
              <span className="text-gray-500">Project</span>
              <span className="text-right min-w-0 [overflow-wrap:anywhere]">{details.project || "—"}</span>
            </div>

            <div className="flex justify-between items-center gap-2">
              <span className="text-gray-500">Workstream</span>
              <span className="text-right min-w-0 [overflow-wrap:anywhere]">{details.workstream}</span>
            </div>

            <div className="flex justify-between items-center gap-2">
              <span className="text-gray-500">Updated</span>
              <span className="text-right min-w-0 [overflow-wrap:anywhere]">{details.updatedAt}</span>
            </div>
          </div>
          <div className="w-full border border-gray-100 my-4 dark:border-gray-700"></div>
          <button
            onClick={() => navigate("/tasks")}
            className="block ml-auto lg:w-full px-3 py-1.5 lg:py-2 bg-blue-700 text-white rounded-lg text-sm"
          >
            Reopen task
          </button>
        </div>
      </div>

      {pending !== null && (
        <ConfirmDelete
          name={pending === "task" ? "task" : "subtask"}
          onCancel={() => setPending(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}