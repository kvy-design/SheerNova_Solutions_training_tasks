import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import blog from "./Blog";

type NewBlogProp = {
  setBlogs: React.Dispatch<React.SetStateAction<typeof blog>>;
};
export default function NewBlog({ setBlogs }: NewBlogProp) {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");

  const navigate = useNavigate();
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newBlog = {
      title,
      slug,
      content,
    };

    setBlogs((prevBlogs) => [...prevBlogs, newBlog]);

    console.log(newBlog);

    navigate("/posts");
  }
  return (
    <div className="border p-4">
      <h2 className="text-xl font-bold">Create New Blog</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="border rounded-sm my-2 p-2 block"
          type="text"
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Type title name"
        />

        <input
          className="border rounded-sm my-2 p-2 block"
          type="text"
          onChange={(e) => setSlug(e.target.value)}
          placeholder="Type slug"
        />

        <input
          className="border rounded-sm my-2 p-2 block"
          type="text"
          onChange={(e) => setContent(e.target.value)}
          placeholder="Type content"
        />
        <button type="submit" className="bg-black text-white p-2 rounded">
          Create Blog
        </button>
      </form>
    </div>
  );
}
