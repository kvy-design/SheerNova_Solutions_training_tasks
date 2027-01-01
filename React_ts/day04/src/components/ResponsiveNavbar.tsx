import React, { useEffect, useState, type JSX } from "react";

function ResponsiveNavbar() {
  const navigation = [
    { name: "Home", href: "/home" },
    { name: "Conatact", href: "/contact" },
    { name: "About Us", href: "/about" },
  ];

  const [darkMode, setDarkMode] = useState(false);
  const [menuBar, setMenuBar] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div>
      <h1 className="flex justify-center text-xl">
        1.Build a Responsive Navbar{" "}
      </h1>
      <br></br>
      <div className={`${darkMode ? "bg-black text-white" : ""} my-2 py-2`}>
        <div className="hidden relative md:flex gap-6 justify-center items-center ">
          {navigation.map((element) => (
            <div key={element.name}>
              <a href={element.href}>{element.name}</a>
            </div>
          ))}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`absolute p-1 rounded ml-10 right-2 cursor-pointer ${darkMode ? "bg-white  text-black" : "bg-black text-white"}`}
          >
            {darkMode ? "light mode" : "dark-mode"}
          </button>
        </div>
        <div className="md:hidden relative flex justify-between items-center my-2 mx-3">
          <div onClick={() => setMenuBar(!menuBar)}>
            {menuBar
              ? navigation.map((element) => (
                  <div key={element.name}>
                    <a href={element.href}>{element.name}</a>
                  </div>
                ))
              : "menu"}
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`absolute p-1 rounded ml-10 right-2 cursor-pointer ${darkMode ? "bg-white text-black" : "bg-black text-white"}`}
          >
            {darkMode ? "light mode" : "dark-mode"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResponsiveNavbar;
