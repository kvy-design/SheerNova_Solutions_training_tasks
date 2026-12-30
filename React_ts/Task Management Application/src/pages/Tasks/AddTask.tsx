import React, { useEffect, useState } from "react";
import taskData from "../../data/data.json";
import assignees from "../../data/assignees";
import { useLocation, useNavigate } from "react-router-dom";
import type { Task } from "../../components/Types/task";

type TaskStatus = "To Do" | "In Progress" | "Completed";
type TaskPriority = "High" | "Medium" | "Low";

const WORKSTREAMS = [
  "Billing & Webhook Pipeline",
  "Authentication",
  "Dashboard",
  "UI & Design",
  "Task Management",
  "Forms",
  "Data Persistence",
  "Routing",
  "Performance",
];

const textClass =
  "mt-1 w-full min-w-0 text-base sm:text-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-slate-900 border border-gray-500 dark:border-slate-600 rounded py-2 px-3 mb-3 focus:outline-none";

const fieldClass =
  "w-full min-w-0 h-9 px-3 text-sm rounded-sm border border-gray-500 dark:border-slate-600 bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-300";

const labelClass = "flex flex-col gap-2 min-w-0 font-semibold";

export default function AddTask() {
  const location = useLocation();
  const navigate = useNavigate();
  const editingTask = location.state?.task as Task | undefined;

  const [title, setTitle] = useState(editingTask?.title || "");
  const [description, setDescription] = useState(
    editingTask?.description || "",
  );
  const [priority, setPriority] = useState<TaskPriority>(
    (editingTask?.priority as TaskPriority) || "Medium",
  );
  const [status, setStatus] = useState<TaskStatus>(
    (editingTask?.status as TaskStatus) || "To Do",
  );
  const [dueDate, setDueDate] = useState(editingTask?.dueDate || "");
  const [workstream, setWorkstream] = useState(
    editingTask?.workstream || "Dashboard",
  );
  const [assignee, setAssignee] = useState(
    editingTask?.assignee?.name || "Alex Rivera",
  );

  useEffect(() => {
    if (localStorage.getItem("tasks") === null) {
      localStorage.setItem("tasks", JSON.stringify(taskData.tasks));
    }
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const selectedAssignee = assignees.find(
      (person) => person.name === assignee,
    );
    if (!selectedAssignee) {
      alert(
        `Assignee "${assignee}" not found. Please select one from the list.`,
      );
      return;
    }

    const tasks: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]");
    const now = new Date().toISOString();
    const fields = {
      title,
      description,
      priority,
      status,
      dueDate,
      workstream,
      assignee: selectedAssignee,
      updatedAt: now,
    };

    const updatedTasks = editingTask
      ? tasks.map((task) =>
          String(task.id) === String(editingTask.id)
            ? { ...task, ...fields }
            : task,
        )
      : [
          ...tasks,
          {
            ...fields,
            id: Date.now(),
            createdAt: now,
            project: "Task Management",
            tags: [],
          },
        ];

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    // alert(editingTask ? "Task updated successfully!" : "Task created successfully!");
    navigate("/tasks");
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-gray-800 dark:text-gray-100">
      <h1 className="mt-3 font-bold text-2xl sm:text-3xl">
        {editingTask ? "Edit Task" : "Create New Task"}
      </h1>
      <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-400">
        Assign priority, status and a target due date for your team
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-3 p-3 sm:p-5 border border-gray-300 dark:border-slate-700 rounded-md shadow-md bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300"
      >
        <label className="block font-semibold">
          Task Title <span className="text-red-500">*</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`${textClass} font-normal`}
            type="text"
            maxLength={50}
            placeholder="eg. Design Welcome page"
            required
          />
        </label>

        <label className="block font-semibold">
          Description <span className="text-red-500">*</span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            maxLength={200}
            className={`${textClass} font-normal resize-y`}
            placeholder="Write description in detail"
            required
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          <label className={labelClass}>
            Priority
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
              className={`${fieldClass} font-normal`}
            >
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Low">Low</option>
            </select>
          </label>

          <label className={labelClass}>
            Status
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
              className={`${fieldClass} font-normal`}
            >
              <option value="To Do">To do</option>
              <option value="In Progress">In progress</option>
              <option value="Completed">Completed</option>
            </select>
          </label>

          <label className={labelClass}>
            <div>
              Due Date <span className="text-red-500 ">*</span>
            </div>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className={`${fieldClass} font-normal`}
              required
            />
          </label>
        </div>

        <div className="mt-3 pb-3 grid grid-cols-1 sm:grid-cols-2 gap-3 border-b border-gray-300 dark:border-slate-700">
          <label className={labelClass}>
            Workstream
            <select
              value={workstream}
              onChange={(e) => setWorkstream(e.target.value)}
              className={`${fieldClass} font-normal`}
            >
              {WORKSTREAMS.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>

          <label className={labelClass}>
            Assignee
            <select
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
              className={`${fieldClass} font-normal`}
            >
              {assignees.map((person) => (
                <option key={person.id} value={person.name}>
                  {person.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-3 flex flex-wrap gap-3 justify-end">
          <button
            type="button"
            onClick={() => navigate("/tasks")}
            className="py-1.5 px-3 text-blue-700 dark:text-blue-400 font-semibold text-sm rounded-md border border-transparent hover:border-blue-300"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="py-1.5 px-3 text-white bg-blue-700 hover:bg-blue-800 font-semibold text-sm rounded-md"
          >
            {editingTask ? "Save Changes" : "Create Task"}
          </button>
        </div>
      </form>
    </div>
  );
}
