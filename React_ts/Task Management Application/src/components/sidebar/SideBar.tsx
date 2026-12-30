import React from "react";
import { NavLink } from "react-router-dom";

export default function SideBar() {
  return (
    <div className="sticky top-0 h-screen flex flex-col justify-between min-h-screen gap-2 border-r border-gray-200 dark:text-white dark:border-gray-700 pr-5">
      <div className=" flex flex-col">
        <div className="flex items-center justify-start px-2 py-1">
          <svg
            height={40}
            width={40}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
          >
            <path
              fill="rgb(108, 59, 246, 1.00)"
              d="M480 96C515.3 96 544 124.7 544 160L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 160C96 124.7 124.7 96 160 96L480 96zM438 209.7C427.3 201.9 412.3 204.3 404.5 215L285.1 379.2L233 327.1C223.6 317.7 208.4 317.7 199.1 327.1C189.8 336.5 189.7 351.7 199.1 361L271.1 433C276.1 438 283 440.5 289.9 440C296.8 439.5 303.3 435.9 307.4 430.2L443.3 243.2C451.1 232.5 448.7 217.5 438 209.7z"
            />
          </svg>

          <h1 className=" font-bold">TaskPro</h1>
        </div>
        <nav className="flex flex-col my-3 gap-2 text-gray-700 dark:text-white py-1 px-2">
          <NavLink
            className={({ isActive }) =>
              isActive ? "text-blue-800 bg-blue-100 p-2 rounded-sm" : "p-2"
            }
            to={"/"}
          >
            Dashboard
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? "text-blue-800 bg-blue-100 p-2 rounded-sm" : "p-2"
            }
            to={"/tasks"}
          >
            My task
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? "text-blue-800 bg-blue-100 p-2 rounded-sm" : "p-2"
            }
            to={"/board"}
          >
            Kanban Board
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? "text-blue-800 bg-blue-100 p-2 rounded-sm" : "p-2"
            }
            to={"/new"}
          >
            Add Task
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? "text-blue-800 bg-blue-100 p-2 rounded-sm" : "p-2"
            }
            to={"/settings"}
          >
            Settings
          </NavLink>
        </nav>
      </div>

      <div className=" text-gray-700 dark:text-white">
        <div className=" flex flex-col gap-2 bg-gray-200 dark:bg-slate-700 rounded-md p-2">
          <p>Q4 product Lounch</p>
          <p>Core Engineering Team</p>
        </div>
        <div className=" bottom-0 flex gap-2">
          <svg
            width={20}
            height={20}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
            className="text-slate-900 dark:text-white "
            fill="currentColor"
          >
            <path
              d="M224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L160 96C107 96 64 139 64 192L64 448C64 501 107 544 160 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480C142.3 480 128 465.7 128 448L128 192C128 174.3 142.3 160 160 160L224 160zM566.6 342.6C579.1 330.1 579.1 309.8 566.6 297.3L438.6 169.3C426.1 156.8 405.8 156.8 393.3 169.3C380.8 181.8 380.8 202.1 393.3 214.6L466.7 288L256 288C238.3 288 224 302.3 224 320C224 337.7 238.3 352 256 352L466.7 352L393.3 425.4C380.8 437.9 380.8 458.2 393.3 470.7C405.8 483.2 426.1 483.2 438.6 470.7L566.6 342.7z"
            />
          </svg>
          <p>Sign out</p>
        </div>
      </div>
    </div>
  );
}
