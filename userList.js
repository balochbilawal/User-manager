import React, { useEffect, useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get("/users").then((res) => setUsers(res.data));
  }, []);

  const deleteUser = async (id) => {
    await API.delete(`/users/${id}`);
    setUsers(users.filter((u) => u._id !== id));
  };

  return (
    <div className="card shadow p-4">
      <h3 className="mb-3 text-center text-success">All Users</h3>
      <table className="table table-bordered table-hover align-middle">
        <thead className="table-primary">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.age}</td>
              <td className="text-center">
                <Link
                  className="btn btn-sm btn-warning me-2"
                  to={`/edit/${u._id}`}
                >
                  ✏️ Edit
                </Link>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => deleteUser(u._id)}
                >
                  🗑️ Delete
                </button>
              </td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center text-muted">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
