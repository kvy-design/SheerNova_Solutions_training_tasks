import React, { useEffect, useState } from "react";
import CardComponent from "./CardComponent";
import task from "../../data/data.json";
import { NavLink } from "react-router-dom";
import assignees from "../../data/assignees";

// type Task = (typeof task.tasks)[number];
type Task = {
  id: number;
  title: string;
  status: string;
  priority: string;
  dueDate: string;
  workstream: string;
  updatedAt: string;
  assignee: {
    id: number;
    name: string;
    email: string;
    avatar: string;
  };
};

export default function Dashboard() {
  // const tasks: Task[] = task.tasks;

  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);
  const totalTasks = tasks.length;
  const inProgress = tasks.filter(
    (task) => task.status === "In Progress",
  ).length;
  const completed = tasks.filter((task) => task.status === "Completed").length;
  const pending = tasks.filter((task) => task.status === "To Do").length;
  const today = new Date();

  const todayDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1,
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const overdue = tasks.filter(
    (task) => task.dueDate < todayDate && task.status !== "Completed",
  ).length;
  const workstreams = [...new Set(tasks.map((task) => task.workstream))];
  console.log("start");
  console.log(workstreams);
  const progress = workstreams.map((name, i) => {
    const filteredTasks = tasks.filter((task) => task.workstream === name);
    console.log(i, filteredTasks);
    const completedTasks = filteredTasks.filter(
      (task) => task.status === "Completed",
    ).length;
    console.log(i, completedTasks);
    const total = filteredTasks.length;

    console.log(i, total);
    console.log(i, Math.round((completedTasks / total) * 100));
    return {
      name,
      completed: completedTasks,
      total,
      percentage: Math.round((completedTasks / total) * 100),
    };
  });


  const recentActivities = [...tasks]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    )
    .slice(0, 4);
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="flex flex-col gap-3 lg:flex-row lg:justify-between lg:items-center">
        <div className="w-full min-w-0 text-center sm:text-left">
          <h1 className="font-bold text-3xl sm:text-4xl break-words">
            Good morning, Alex
          </h1>

          <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-white leading-relaxed break-words">
            Here is your team's task velocity and sprint progress for Dec 18,
            2026
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 justify-center sm:justify-start lg:justify-end shrink-0">
          <NavLink
            to="/board"
            className="my-2 px-4 py-2 text-blue-700 font-semibold text-sm border border-gray-400 dark:border-white dark:text-blue-500 rounded-md text-center"
          >
            Open Board
          </NavLink>

          <NavLink
            to="/new"
            className="my-2 flex items-center justify-center gap-2 text-white bg-blue-700 font-semibold py-2 px-4 text-sm rounded-md"
          >
            <svg
              width={15}
              height={15}
              viewBox="0 0 640 640"
              fill="currentColor"
            >
              <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" />
            </svg>
            Create Task
          </NavLink>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="mt-6 grid grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-4 gap-4">
        <CardComponent
          title={"Total Tasks"}
          number={totalTasks}
          desc={"+6 this week"}
          icon={"+"}
        />

        <CardComponent
          title={"In Progress"}
          number={inProgress}
          desc={"+6 this week"}
          icon={"+"}
        />

        <CardComponent
          title={"Completed"}
          number={completed}
          desc={"+6 this week"}
          icon={"+"}
        />

        <CardComponent
          title={"OverDue"}
          number={overdue}
          desc={"+6 this week"}
          icon={"+"}
        />
      </div>

      {/* Progress and Recent Activity */}
      <div className="flex flex-col lg:flex-row gap-4 items-stretch w-full">
        {/* Workstream Progress */}
        <div className="w-full min-w-0 lg:flex-1 mt-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-black rounded-xl py-4 px-4 shadow-sm">
          {progress.map((item) => (
            <div key={item.name} className="mb-4 dark:text-white">
              <div className="mb-1 text-sm font-medium text-gray-700 dark:text-white flex justify-between gap-2">
                <span className="break-words min-w-0">{item.name}</span>

                <span className="shrink-0 text-right">
                  {item.completed}/{item.total} ({item.percentage}%)
                </span>
              </div>

              <div className="w-full bg-gray-200 dark:bg-slate-900 rounded-full h-2">
                <div
                  className="bg-indigo-600 h-2 rounded-full"
                  style={{ width: `${item.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="w-full min-w-0 lg:flex-1 mt-0 lg:mt-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-black dark:text-white rounded-xl py-4 px-4 shadow-sm">
          <div className="flex justify-between items-center gap-2 mb-5">
            <h2 className="font-bold text-lg">Recent Activity</h2>

            <span className="text-sm text-gray-500 dark:text-white shrink-0">
              Today
            </span>
          </div>

          {recentActivities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-3 py-3 border-b last:border-0 min-w-0"
            >
              <img
                src={
                  assignees.find(
                    (person) => person.id === activity.assignee?.id,
                  )?.avatar
                }
                alt={activity.assignee?.name || "Unknown"}
                className="w-9 h-9 rounded-full shrink-0"
              />

              <div className="min-w-0 flex-1 break-words">
                <p className="text-sm text-gray-700 dark:text-white leading-relaxed">
                  <span className="font-semibold">
                    {activity.assignee?.name}
                  </span>{" "}
                  updated task{" "}
                  <span className="text-indigo-500 font-medium">
                    TP-{activity.id}
                  </span>{" "}
                  ({activity.status})
                </p>

                <p className="text-xs text-gray-500 dark:text-gray-300 mt-1 break-words">
                  {activity.title}
                </p>

                <span className="text-xs text-gray-400">
                  Updated: {activity.updatedAt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
