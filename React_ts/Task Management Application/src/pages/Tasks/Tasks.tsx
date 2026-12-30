import React, { useEffect, useState } from "react";
import data from "../../data/data.json";
import Table from "../../components/Table/Table";
import type { Task } from "../../components/Types/task";
import "../../index.css";
import { NavLink } from "react-router-dom";

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sortFilter, setSortFilter] = useState("due-asc");
  const [archieve , setARchieve] = useState(false)

  // if(search !== ""){

  // }


  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks === null) {
      localStorage.setItem("tasks", JSON.stringify(data.tasks));
      setTasks(data.tasks as Task[]);
    } else {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  const handleUpdate = (updatedTask: Task) => {
    const updatedTasks = tasks.map((task) =>
      task.id === updatedTask.id ? updatedTask : task,
    );
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    const matchesSearch =
      task.title?.toLowerCase().includes(search.toLowerCase()) ||
      String(task.id).includes(search) ||
      task.dueDate.includes(search);

    return matchesStatus && matchesPriority && matchesSearch;
  });

  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);

  const startIndex = (currentPage - 1) * tasksPerPage;
  const priorityRank: Record<string, number> = { Low: 1, Medium: 2, High: 3 };

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortFilter) {
      case "due-desc":
        return b.dueDate.localeCompare(a.dueDate);
      case "priority-desc":
        return priorityRank[b.priority] - priorityRank[a.priority];
      case "priority-asc":
        return priorityRank[a.priority] - priorityRank[b.priority];
      default: // "due-asc"
        return a.dueDate.localeCompare(b.dueDate);
    }
  });

  const currentTasks = sortedTasks.slice(startIndex, startIndex + tasksPerPage);

  // const currentTasks = filteredTasks.slice(
  //   startIndex,
  //   startIndex + tasksPerPage,
  // );

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleDelete = (id: number) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);

    setTasks(updatedTasks);

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const handleArchive = (id: number) => {
    setARchieve(!archieve)
  const updatedTasks = tasks.map((task) =>
    task.id === id ? { ...task, archived:archieve  } : task
  );

  console.log('handleArchieved called')
  setTasks(updatedTasks);
  console.log('task updated',updatedTasks)
  localStorage.setItem("tasks", JSON.stringify(updatedTasks));
};
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
    <div>
      <h1 className="font-semibold text-2xl sm:text-4xl">All assigned tasks</h1>
      <p className="text-sm sm:text-base text-slate-500 dark:text-slate-300">
        Filter, sort and manage your tasks
      </p>
    </div>
    <NavLink
      to="/new"
      className="flex justify-center items-center gap-2 text-white bg-blue-700 font-semibold py-2 px-3 text-sm rounded-md whitespace-nowrap"
    >
      + Create Task
    </NavLink>
  </div>

  <div className="flex flex-col lg:flex-row lg:justify-between gap-3 border border-gray-200 dark:border-slate-700 rounded-md shadow-sm p-3 my-3">
    <input
      type="search"
      aria-label="Search tasks"
      value={search}
      onChange={(e) => {
        setSearch(e.target.value);
        setCurrentPage(1);
      }}
      placeholder="Search by task id or title..."
      className="w-full lg:max-w-xs h-10 px-3 text-sm rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-white focus:outline-none focus:border-slate-400"
    />

    <div className="grid grid-cols-1 sm:grid-cols-3 lg:flex gap-2">
      <select aria-label="Status" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }} className="w-full lg:w-auto px-3 py-2 text-sm rounded border border-slate-200 text-gray-600 bg-white dark:text-white dark:border-slate-700 dark:bg-slate-800">
        <option value="all">All Statuses</option>
        <option value="To Do">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <select aria-label="Priority" value={priorityFilter} onChange={(e) => { setPriorityFilter(e.target.value); setCurrentPage(1); }} className="w-full lg:w-auto px-3 py-2 text-sm rounded border border-slate-200 text-gray-600 bg-white dark:text-white dark:border-slate-700 dark:bg-slate-800">
        <option value="all">All Priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <select aria-label="Sort by" value={sortFilter} onChange={(e) => { setSortFilter(e.target.value); setCurrentPage(1); }} className="w-full lg:w-auto px-3 py-2 text-sm rounded border border-slate-200 text-gray-600 bg-white dark:text-white dark:border-slate-700 dark:bg-slate-800">
        <option value="due-asc">Due Date (Soonest)</option>
        <option value="due-desc">Due Date (Latest)</option>
        <option value="priority-desc">Priority (High to Low)</option>
        <option value="priority-asc">Priority (Low to High)</option>
      </select>
    </div>
  </div>

      {filteredTasks.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No tasks found.</p>
      ) : (
        <Table
          tasks={currentTasks}
          currentPage={currentPage}
          totalPages={totalPages}
          startIndex={startIndex}
          totalTasks={filteredTasks.length}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onPageChange={setCurrentPage}
          onDelete={handleDelete}
          onUpdate={handleUpdate}
          onArchieve={handleArchive}
        />
      )}
    </div>
  );
}

