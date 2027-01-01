import React from "react";
import { BrowserRouter, Link, NavLink, Route, Routes } from "react-router-dom";

export default function Header() {
  return (
    <div className="mt-4 border">
      <BrowserRouter>
      <nav className="flex justify-between p-2 my-3 bg-yellow-200 text-black font-bold ">
          <div><NavLink to={'logo'}>Logo</NavLink></div>
          <div className="flex gap-3">
            <NavLink to={'/'}>Home</NavLink>
            <NavLink to={'/about'}>About</NavLink>
            <NavLink to={'/login'}>Login</NavLink>

          </div>
      </nav>
      <Routes>
        <Route path="/" element={<h1>Welcome, Home</h1>}/>
        <Route path="/about" element={<h1>About us</h1>}/>
        <Route path="/login" element={<h1>Login page</h1>}/>
          
        <Route path="/logo" element={<h1>logo</h1>}/>
        <Route path="/*" element={<div><h1>404 Error</h1> <Link to='/'><button className="bg-black p-2 px-3 m-2 text-white">Go Home</button></Link></div>}/>
      </Routes>
      </BrowserRouter>
    </div>
  );
}
