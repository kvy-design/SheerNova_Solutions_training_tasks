
import React, { useState } from "react";
import blog from "./Blog";
import { BrowserRouter, NavLink, Route, Routes, useNavigate } from "react-router-dom";
import NewBlog from "./NewBlog";


export default function DynamicRouting() {

    const [blogs,setBlogs] = useState(blog)
  
  return (
    <div className="border">

    <BrowserRouter>
      <div className="p-5">
        <h1 className="text-2xl font-bold">Welcome to Blogs</h1>
        <nav className="my-4">
          <NavLink className="text-blue-500 mr-4" to="/posts">
            All Blogs
          </NavLink>

          <NavLink className="text-blue-500" to="/posts/new">
            Create New Blog
          </NavLink>
        </nav>

        <Routes>
          <Route
            path="/posts"
            element={
              <div>
                <h2 className="text-xl font-bold mb-3">List of Blogs</h2>

                {blogs.map((data) => (
                  <div key={data.slug}>
                    <NavLink
                      className="text-blue-500"
                      to={`/posts/${data.slug}`}
                    >
                      {data.title}
                    </NavLink>
                  </div>
                ))}
              </div>
            }
          />
          <Route
            path="/posts/new"
            element={<NewBlog setBlogs={setBlogs}/>}
          />
          {blogs.map((data) => (
            <Route
              key={data.slug}
              path={`/posts/${data.slug}`}
              element={
                <div>
                  <h1 className="text-xl font-bold">{data.title}</h1>

                  <p>{data.content}</p>
                </div>
              }
            />
          ))}
        </Routes>
      </div>
    </BrowserRouter>
    </div>
  );
}
