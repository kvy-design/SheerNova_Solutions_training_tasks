import React from "react";
import { useLangContx } from "../context/LanguageContext";

export default function UseLang() {
  const { local, switchLang, text } = useLangContx();
  return (
    <div className="border-4 m-4 p-4 border-green-700">
        <span>task-4</span>
      <p className="font-semibold text-2xl ">Text Language Switcher</p>
      <p>text - {text}</p>
      <button className='px-4 py-2 text-white bg-amber-700 rounded-sm mr-3' onClick={() => switchLang("guj")}>Gujarati</button>
      <button className='px-4 py-2 text-white bg-amber-700 rounded-sm mr-3' onClick={() => switchLang("hn")}>Hindi</button>
      <button className='px-4 py-2 text-white bg-amber-700 rounded-sm mr-3' onClick={() => switchLang("en")}>English</button>
    </div>
  );
}
