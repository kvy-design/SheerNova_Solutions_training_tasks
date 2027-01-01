import React, { useState } from "react";

export default function SerchFilter() {
  const [search, setSearch] = useState("");
  const users = [
    " Liam Bennett ",
    "Emma Sanders",
    "Noah Brooks",
    "Olivia Hayes",
    "Lucas Morgan ",
    "Sophia Reed",
    " Jackson Parker",
    " Ava Richardson",
  ];

  const filterUser = users.filter((user) => {
    return user.trim().toLowerCase().includes(search.trim().toLowerCase());
  });
  return (
    <div>
      <h1>
       Ex 4 : Create a SearchFilter component — input filters a list in real-time
        (case-insensitive)
      </h1>
      <input
        type="text"
        name="search"
        placeholder="search name.."
        onChange={(e) => setSearch(e.target.value)}
        value={search}
      />
      {filterUser.map((user) => (
        <p>{user}</p>
      ))}
    </div>
  );
}
