import React from "react";

interface TypeCard {
  title: string;
  icon: string;
  number: number;
  desc: string;
}

export default function CardComponent({ title, icon, number, desc }: TypeCard) {
  return (
    <div className="w-full min-w-0  border border-gray-200 shadow-sm py-3 px-4 rounded-xl flex-1 bg-white dark:bg-slate-800 dark:text-white dark:border-gray-900">
      <div className="flex justify-between items-center">
        <div className="text-sm font-medium text-gray-600 dark:text-white">
          {title}
        </div>

        <div className="p-2 bg-indigo-100 dark:bg-gray-600 rounded-lg">
          {icon}
        </div>
      </div>

      <div className="flex justify-between items-center mt-4">
        <h1 className="font-bold text-3xl">{number}</h1>

        <div className="text-xs text-gray-500 dark:text-white">{desc}</div>
      </div>
    </div>
  );
}
