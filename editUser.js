import React, { useState, useEffect } from "react";
import API from "../api";
import { useNavigate, useParams } from "react-router-dom";

export default function EditUser() {
  const { id } = useParams();
  const [form, setForm] = useState({ name: "", email: "", age: "" });
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/users").then((res) => {
      const user = res.data.find((u) => u._id === id);
      if (user) setForm(user);
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.put(`/users/${id}`, form);
    navigate("/");
  };

  return (
    <div className="card shadow p-4">
      <h3 className="text-center text-warning mb-3">Edit User</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name</label>
          <input
            className="form-control"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input
            className="form-control"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div className="mb-3">
          <label>Age</label>
          <input
            type="number"
            className="form-control"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            required
          />
        </div>
        <button type="submit" className="btn btn-warning w-100">
          ✅ Update User
        </button>
      </form>
    </div>
  );
}
