import React, { useState } from "react";

export default function TodoList() {
  const [task, setTask] = useState("");
  const [todo, setTodos] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([...todo, newTodo]);
    setTask("");
  }
  function deleteTodo(id) {
    setTodos(todo.filter((li) => li.id !== id));
  }

  function toggleTodo(id) {
    setTodos(todo.map((li) => (li.id === id ? { ...li, completed: !li.completed } : li)));
  }

  return (
    <div>
      <h1>
        Ex 2 : Create a TodoList — add, toggle complete, delete, clear
        completed, count remaining
      </h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          onChange={(e) => setTask(e.target.value)}
          value={task}
          
        ></input>
        <button type="submit">Add +(Task)</button>
      </form>
      {todo.map((list) => (
        <div
          key={list.id}
          id={list.id}
          style={{ display: "flex", alignItems: "center" }}
        >
          <input type="checkbox" onClick={() => toggleTodo(list.id)} />
          <label style={{ marginRight: 10 , color : list.completed ? 'lightGray' : 'black' }}>{list.text}</label>
          <svg
            onClick={() => deleteTodo(list.id)}
            style={{ cursor: "pointer" }}
            width={16}
            height={16}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
          >
            <path
              fill="rgb(255, 0, 0)"
              d="M262.2 48C248.9 48 236.9 56.3 232.2 68.8L216 112L120 112C106.7 112 96 122.7 96 136C96 149.3 106.7 160 120 160L520 160C533.3 160 544 149.3 544 136C544 122.7 533.3 112 520 112L424 112L407.8 68.8C403.1 56.3 391.2 48 377.8 48L262.2 48zM128 208L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 208L464 208L464 512C464 520.8 456.8 528 448 528L192 528C183.2 528 176 520.8 176 512L176 208L128 208zM288 280C288 266.7 277.3 256 264 256C250.7 256 240 266.7 240 280L240 456C240 469.3 250.7 480 264 480C277.3 480 288 469.3 288 456L288 280zM400 280C400 266.7 389.3 256 376 256C362.7 256 352 266.7 352 280L352 456C352 469.3 362.7 480 376 480C389.3 480 400 469.3 400 456L400 280z"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
