import { useEffect, useState } from "react";
import type { Task } from "../Types/task";
import { useNavigate } from "react-router-dom";

interface TableProps {
  tasks: Task[];
  currentPage: number;
  totalPages: number;
  startIndex: number;
  totalTasks: number;
  onPrevious: () => void;
  onNext: () => void;
  onPageChange: (page: number) => void;
  onDelete: (id: number) => void;
  onUpdate?: (task: Task) => void;
  onArchieve?: (id: number) => void;
}

const HEADINGS = [
  "ID",
  "Title",
  "Subtasks",
  "Priority",
  "Status",
  "Due Date",
  "Action",
];

const pageButton =
  "px-3 py-1 min-w-9 min-h-9 text-sm rounded border text-slate-500 dark:text-slate-300 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700";

const menuItem =
  "flex justify-between items-center gap-2 w-full px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-slate-700";

const cellText = "text-sm text-slate-500 dark:text-slate-400";

export default function Table({
  tasks,
  currentPage,
  totalPages,
  startIndex,
  totalTasks,
  onPrevious,
  onNext,
  onPageChange,
  onDelete,
}: TableProps) {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [menuPos, setMenuPos] = useState({ top: 0, right: 0 });

  const navigate = useNavigate();

  useEffect(() => {
    function closeMenu() {
      setOpenMenu(null);
    }

    document.addEventListener("mousedown", closeMenu);
    window.addEventListener("scroll", closeMenu, true);
    window.addEventListener("resize", closeMenu);

    return () => {
      document.removeEventListener("mousedown", closeMenu);
      window.removeEventListener("scroll", closeMenu, true);
      window.removeEventListener("resize", closeMenu);
    };
  }, []);

  return (
    <div className="w-full min-w-0 ">
      <div className="flex flex-col w-full min-w-0  text-gray-700 dark:text-gray-200 bg-white dark:bg-slate-800 shadow-md rounded-lg">
        <div className="w-full min-w-0 max-w-full overflow-x-auto pb-1">
          <table className="w-full min-w-[900px] text-left whitespace-nowrap ">
            <thead>
              <tr>
                {HEADINGS.map((heading) => (
                  <th
                    key={heading}
                    className="p-4 text-sm font-normal text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {tasks.map((task) => (
                <tr
                  key={task.id}
                  className={`hover:shadow-lg hover:bg-slate-50 dark:hover:bg-slate-700 border-b border-slate-200 dark:border-slate-700 ${
                    task.archived ? "line-through" : ""
                  }`}
                >
                  <td className={`p-4 ${cellText}`}>{task.id}</td>

                  <td
                    tabIndex={0}
                    className="group p-4 w-full max-w-[16rem] min-w-[12rem] lg:max-w-0 lg:min-w-0"
                  >
                    <p className="truncate text-sm font-medium text-slate-700 dark:text-white group-hover:whitespace-normal group-focus:whitespace-normal group-hover:[overflow-wrap:anywhere] group-focus:[overflow-wrap:anywhere]">
                      {task.title}
                    </p>
                  </td>

                  <td className={`p-4 ${cellText}`}>
                    {task.subTasks?.length ?? 0}
                  </td>

                  <td className={`p-4 ${cellText}`}>{task.priority}</td>

                  <td className={`p-4 ${cellText}`}>{task.status}</td>

                  <td className={`p-4 ${cellText}`}>{task.dueDate}</td>

                  {/* Actions */}
                  <td className="p-4">
                    <div className="flex gap-2 items-center">
                      {/* View */}
                      <button
                        type="button"
                        aria-label="View task"
                        onClick={() =>
                          navigate(`/tasks/${task.id}`, {
                            state: `${task.id}`,
                          })
                        }
                      >
                        <svg
                          className="text-slate-500 dark:text-white"
                          fill="currentColor"
                          width={20}
                          height={20}
                          viewBox="0 0 640 640"
                        >
                          <path d="M320 96C239.2 96 174.5 132.8 127.4 176.6C80.6 220.1 49.3 272 34.4 307.7C31.1 315.6 31.1 324.4 34.4 332.3C49.3 368 80.6 420 127.4 463.4C174.5 507.1 239.2 544 320 544C400.8 544 465.5 507.2 512.6 463.4C559.4 419.9 590.7 368 605.6 332.3C608.9 324.4 608.9 315.6 605.6 307.7C590.7 272 559.4 220 512.6 176.6C465.5 132.9 400.8 96 320 96zM176 320C176 240.5 240.5 176 320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320zM320 256C320 291.3 291.3 320 256 320C244.5 320 233.7 317 224.3 311.6C223.3 322.5 224.2 333.7 227.2 344.8C240.9 396 293.6 426.4 344.8 412.7C396 399 426.4 346.3 412.7 295.1C400.5 249.4 357.2 220.3 311.6 224.3C316.9 233.6 320 244.4 320 256z" />
                        </svg>
                      </button>

                      {/* More Actions */}
                      <div onMouseDown={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          aria-label="More actions"
                          onClick={(e) => {
                            const rect =
                              e.currentTarget.getBoundingClientRect();

                            const menuHeight = 80;

                            const fitsBelow =
                              rect.bottom + menuHeight + 8 < window.innerHeight;

                            setMenuPos({
                              top: fitsBelow
                                ? rect.bottom + 8
                                : rect.top - menuHeight - 8,

                              right:
                                document.documentElement.clientWidth -
                                rect.right,
                            });

                            setOpenMenu(openMenu === task.id ? null : task.id);
                          }}
                        >
                          <svg
                            width={20}
                            height={20}
                            className="text-slate-900 dark:text-white"
                            fill="currentColor"
                            viewBox="0 0 640 640"
                          >
                            <path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z" />
                          </svg>
                        </button>

                        {openMenu === task.id && (
                          <div
                            style={{
                              top: menuPos.top,
                              right: menuPos.right,
                            }}
                            className="fixed z-40 w-32 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-600 rounded-md shadow-lg"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                navigate("/new", {
                                  state: { task },
                                });
                                setOpenMenu(null);
                              }}
                              className={`${menuItem} dark:text-white`}
                            >
                              <span>Edit</span>

                              <svg
                                height={20}
                                width={20}
                                className="text-slate-800 dark:text-white"
                                fill="currentColor"
                                viewBox="0 0 640 640"
                              >
                                <path d="M100.4 417.2C104.5 402.6 112.2 389.3 123 378.5L304.2 197.3L338.1 163.4C354.7 180 389.4 214.7 442.1 267.4L476 301.3L442.1 335.2L260.9 516.4C250.2 527.1 236.8 534.9 222.2 539L94.4 574.6C86.1 576.9 77.1 574.6 71 568.4C64.9 562.2 62.6 553.3 64.9 545L100.4 417.2zM156 413.5C151.6 418.2 148.4 423.9 146.7 430.1L122.6 517L209.5 492.9C215.9 491.1 221.7 487.8 226.5 483.2L155.9 413.5zM510 267.4C493.4 250.8 458.7 216.1 406 163.4L372 129.5C398.5 103 413.4 88.1 416.9 84.6C430.4 71 448.8 63.4 468 63.4C487.2 63.4 505.6 71 519.1 84.6L554.8 120.3C568.4 133.9 576 152.3 554.8 222.5C551.3 226 536.4 240.9 509.9 267.4z" />
                              </svg>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setDeleteId(task.id);
                                setOpenMenu(null);
                              }}
                              className={`${menuItem} text-red-600`}
                            >
                              <span>Delete</span>

                              <svg
                                width={20}
                                height={20}
                                className="text-slate-800 dark:text-white"
                                fill="currentColor"
                                viewBox="0 0 640 640"
                              >
                                <path d="M232.7 69.9C237.1 56.8 249.3 48 263.1 48L377 48C390.8 48 403 56.8 407.4 69.9L416 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L224 96L232.7 69.9zM128 208L512 208L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 208zM216 272C202.7 272 192 282.7 192 296L192 488C192 501.3 202.7 512 216 512C229.3 512 240 501.3 240 488L240 296C240 282.7 229.3 272 216 272zM320 272C306.7 272 296 282.7 296 296L296 488C296 501.3 306.7 512 320 512C333.3 512 344 501.3 344 488L344 296C344 282.7 333.3 272 320 272zM424 272C410.7 272 400 282.7 400 296L400 488C400 501.3 410.7 512 424 512C437.3 512 448 501.3 448 488L448 296C448 282.7 437.3 272 424 272z" />
                              </svg>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Responsive Pagination */}
        <div className="flex flex-col gap-3 px-4 py-4 border-t border-gray-200 dark:border-slate-700 sm:flex-row sm:justify-between sm:items-center">
          {/* Showing Tasks */}
          <div className="text-sm text-slate-500 dark:text-slate-400 text-center sm:text-left whitespace-nowrap">
            Showing{" "}
            <b>
              {tasks.length === 0 ? 0 : startIndex + 1}-
              {Math.min(startIndex + tasks.length, totalTasks)}
            </b>{" "}
            of <b>{totalTasks}</b>
          </div>

          {/* Mobile Pagination */}
          <div className="flex items-center justify-center gap-2 sm:hidden">
            <button
              type="button"
              onClick={onPrevious}
              disabled={currentPage === 1}
              className={`${pageButton} px-3 disabled:opacity-40`}
            >
              Prev
            </button>

            <span className="text-sm font-medium text-slate-600 dark:text-white px-2 whitespace-nowrap">
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              onClick={onNext}
              disabled={currentPage === totalPages || totalPages === 0}
              className={`${pageButton} px-3 disabled:opacity-40`}
            >
              Next
            </button>
          </div>

          {/* Desktop Pagination */}
          <div className="hidden sm:flex items-center gap-1 flex-wrap">
            <button
              type="button"
              onClick={onPrevious}
              disabled={currentPage === 1}
              className={`${pageButton} disabled:opacity-40`}
            >
              Prev
            </button>

            {/* {Array.from({ length: totalPages }, (_, index) => {
              const pageNumber = index + 1;

              return (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => onPageChange(pageNumber)}
                  className={
                    currentPage === pageNumber
                      ? "px-3 py-1 min-w-9 min-h-9 text-sm rounded border text-white bg-blue-700 border-blue-700"
                      : pageButton
                  }
                >
                  {pageNumber}
                </button>
              );
            })} */}

            {Array.from(
              { length: Math.min(totalPages, 4) },
              (_, index) => index + 1,
            ).map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => onPageChange(pageNumber)}
                className={
                  currentPage === pageNumber
                    ? "px-3 py-1 min-w-9 min-h-9 text-sm rounded border text-white bg-blue-700 border-blue-700"
                    : pageButton
                }
              >
                {pageNumber}
              </button>
            ))}

            {totalPages > 4 && (
              <>
                <span className="px-2 text-slate-500 dark:text-slate-400">
                  ...
                </span>

                <button
                  type="button"
                  onClick={() => onPageChange(totalPages)}
                  className={
                    currentPage === totalPages
                      ? "px-3 py-1 min-w-9 min-h-9 text-sm rounded border text-white bg-blue-700 border-blue-700"
                      : pageButton
                  }
                >
                  {totalPages}
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onNext}
              disabled={currentPage === totalPages || totalPages === 0}
              className={`${pageButton} disabled:opacity-40`}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg w-full max-w-sm">
            <h2 className="text-xl font-bold dark:text-white">Delete Task?</h2>

            <p className="text-gray-500 dark:text-gray-300 mt-3">
              Are you sure you want to delete this task? This action cannot be
              undone.
            </p>

            <div className="flex flex-wrap justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 border rounded-md dark:text-white"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => {
                  onDelete(deleteId);
                  setDeleteId(null);
                }}
                className="px-4 py-2 bg-red-600 text-white rounded-md"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
