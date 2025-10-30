import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const [form, setForm] = useState({ name: "", email: "", age: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/users", form);
    navigate("/");
  };

  return (
    <div className="card shadow p-4">
      <h3 className="text-center text-primary mb-3">Add New User</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name</label>
          <input
            className="form-control"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div className="mb-3">
          <label>Age</label>
          <input
            type="number"
            className="form-control"
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            required
          />
        </div>
        <button type="submit" className="btn btn-success w-100">
          💾 Save User
        </button>
      </form>
    </div>
  );
}
