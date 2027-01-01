import React, { useState } from "react";

export default function RegistrationValidate() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confrmPassword: "",
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  function handleSubmit(e) {
    e.preventDefault();

    setError("");
    if (!form.email.trim()) {
      setError("email required");
      return;
    }
    if (!form.password.trim()) {
      setError("password required");
      return;
    }
    if (!form.name.trim()) {
      setError("name required");
      return;
    }
    if (form.password !== form.confrmPassword) {
      setError("invalid password");
      return
    }
    alert("Registration successful!");
  }
  return (
    <div>
      <h1>
        Ex 3 : Build a Registration form with name/email/password/confirm —
        validation on submit
      </h1>
      <form onSubmit={(e) => handleSubmit(e)}>
        <fieldset>
          <legend>User Form</legend>
          <label>Name : </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <br></br>
          <br></br>
          <label>Email : </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <br></br>
          <br></br>
          <label>Password : </label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <br></br>
          <br />
          <label>Confirm Password : </label>
          <input
            type="password"
            name="confrmPassword"
            value={form.confrmPassword}
            onChange={handleChange}
            required
          />
          <br />
          <br />
          {error && <p style={{color : 'red'}}>{error}</p>}
          <br />
          <br />
          <button type="submit">Submit</button>
        </fieldset>
      </form>
    </div>
  );
}
