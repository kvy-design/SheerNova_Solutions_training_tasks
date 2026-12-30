import React, { useState } from "react";

export default function Settings() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  function handleTheme(theme: "light" | "dark") {
    setTheme(theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    console.log(theme);
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 dark:text-white dark:bg-slate-900">
      <div>
        <h1 className="text-4xl sm:text-4xl  font-bold">
          WorkSpace Preferences
        </h1>
        <span className="text-sm text-gray-600 dark:text-gray-200">
          Select appearace, notifications, and default task views
        </span>
      </div>

      <div className="bg-white border border-slate-200 dark:border-black rounded-lg p-3 my-5 shadow-sm dark:bg-slate-800 dark:text-white">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
          Appearance
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-200 mb-5">
          Select your preferred theme mode for TaskPro.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => handleTheme("light")}
            className="flex items-center gap-3 border-2 border-slate-200 dark:bg-white dark:text-black rounded-lg p-4 text-left focus:border-indigo-600 focus:ring-3 focus:ring-indigo-200"
          >
            <div className="bg-slate-100 dark:bg-slate-700 p-2 rounded">
              <svg
                width={20}
                height={20}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                className="dark:text-white"
                fill="currentColor"
              >
                <path d="M320 32C328 32 335.4 36 339.9 42.6L398.7 130L502.1 109.8C509.9 108.3 518 110.7 523.7 116.4C529.4 122.1 531.8 130.2 530.3 138L510 241.3L597.4 300.1C604 304.5 608 312 608 320C608 328 604 335.4 597.4 339.9L510 398.7L530.2 502C531.7 509.8 529.3 517.9 523.6 523.6C517.9 529.3 509.8 531.7 502 530.2L398.7 510L339.9 597.4C335.4 604 328 608 320 608C312 608 304.6 604 300.1 597.4L241.3 510L137.9 530.2C130.1 531.7 122 529.3 116.3 523.6C110.6 517.9 108.2 509.8 109.7 502L130 398.7L42.6 339.9C36 335.4 32 328 32 320C32 312 36 304.6 42.6 300.1L130 241.3L109.8 137.9C108.3 130.1 110.7 122 116.4 116.3C122.1 110.6 130.2 108.2 138 109.7L241.3 129.9L300.1 42.5L301.9 40.2C306.4 35 313 32 320 32zM272.2 170C266.8 178 257.2 182 247.7 180.2L163.7 163.8L180.1 247.8C181.9 257.3 177.9 266.9 169.9 272.3L99 320L170 367.8C178 373.2 182 382.8 180.2 392.3L163.8 476.3L247.8 459.9L251.3 459.5C259.6 459.1 267.6 463.1 272.3 470.1L320.1 541.1L367.9 470.1L370.1 467.3C375.7 461.2 384.1 458.3 392.4 460L476.4 476.4L460 392.4C458.2 382.9 462.2 373.3 470.2 367.9L541.2 320.1L470.2 272.3C462.2 266.9 458.2 257.3 460 247.8L476.4 163.8L392.4 180.2C382.9 182 373.3 178 367.9 170L320.1 99L272.3 170zM320 440C253.7 440 200 386.3 200 320C200 253.7 253.7 200 320 200C386.3 200 440 253.7 440 320C440 386.3 386.3 440 320 440zM320 248C280.2 248 248 280.2 248 320C248 359.8 280.2 392 320 392C359.8 392 392 359.8 392 320C392 280.2 359.8 248 320 248z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Light Mode</p>
              <p className="text-xs text-slate-500">Crisp daylight surfaces</p>
            </div>
          </button>

          <button
            onClick={() => handleTheme("dark")}
            className="flex items-center gap-3 bg-slate-900 text-white border-2 border-slate-200 rounded-lg p-4 text-left focus:border-indigo-600 focus:ring-3 focus:ring-indigo-200"
          >
            <div className="bg-gray-700 p-2 rounded">
              <svg
                width={20}
                height={20}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
              >
                <path
                  fill="rgb(255, 255, 255)"
                  d="M303.3 112.7C196.2 121.2 112 210.8 112 320C112 434.9 205.1 528 320 528C353.3 528 384.7 520.2 412.6 506.3C309.2 482.9 232 390.5 232 280C232 214.2 259.4 154.9 303.3 112.7zM64 320C64 178.6 178.6 64 320 64C339.4 64 358.4 66.2 376.7 70.3C386.6 72.5 394 80.8 395.2 90.8C396.4 100.8 391.2 110.6 382.1 115.2C321.5 145.4 280 207.9 280 280C280 381.6 362.4 464 464 464C469 464 473.9 463.8 478.8 463.4C488.9 462.6 498.4 468.2 502.6 477.5C506.8 486.8 504.6 497.6 497.3 504.6C451.3 548.8 388.8 576 320 576C178.6 576 64 461.4 64 320z"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold ">Dark Mode</p>
              <p className="text-xs ">Low-glare slate surfaces</p>
            </div>
          </button>
        </div>
      </div>

      <div className="bg-white border dark:bg-slate-800 dark:border-black dark:text-white border-slate-200 rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
          Notifications & Defaults
        </h2>

        <p className="text-sm text-slate-500 mb-5 dark:text-slate-300">
          Control how TaskPro alerts you about assignments and deadlines.
        </p>

        <div className="flex justify-between items-center py-3 border-b border-slate-200">
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Task assignment alerts
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-200">
              Receive an email when a teammate assigns a task to you.
            </p>
          </div>

          <input
            type="checkbox"
            defaultChecked
            className="w-4 h-4 shrink-0 accent-blue-600 cursor-pointer"
          />
        </div>

        <div className="flex justify-between items-center gap-4 py-3 border-b border-slate-200">
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Daily due-date digest
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-200">
              Morning summary of tasks due within the next 48 hours.
            </p>
          </div>

          <input
            type="checkbox"
            defaultChecked
            className="w-4 h-4 shrink-0 accent-blue-600 cursor-pointer"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 py-3">
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Default landing view
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-200">
              Choose which workspace view opens after sign in.
            </p>
          </div>

          <select className="border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white dark:bg-slate-900 dark:text-white text-slate-700 focus:outline-none focus:border-indigo-500">
            <option>Dashboard</option>
            <option>My Tasks</option>
            <option>Kanban Board</option>
          </select>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between gap-3 border-t border-slate-200 pt-4 mt-2">
          <button className="w-full sm:w-auto border border-slate-300 rounded-lg px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 dark:text-slate-200 dark:hover:text-black">
            Restore Sample Tasks
          </button>

          <button className="w-full sm:w-auto bg-indigo-700 text-white rounded-lg px-5 py-2 text-sm font-medium hover:bg-indigo-800">
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}
