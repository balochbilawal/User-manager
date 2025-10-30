import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import UserList from "./component/userList";
import AddUser from "./component/createList";
import EditUser from "./component/editUser";

function App() {
  return (
    <Router>
      <div className="container mt-4">
        <h1 className="text-center mb-4 text-primary">👥 User Manager</h1>

        <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4 rounded shadow-sm">
          <div className="container-fluid">
            <Link className="navbar-brand fw-bold" to="/">
              Home
            </Link>
            <div>
              <Link className="btn btn-outline-primary me-2" to="/">
                Users
              </Link>
              <Link className="btn btn-primary" to="/add">
                Add User
              </Link>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/add" element={<AddUser />} />
          <Route path="/edit/:id" element={<EditUser />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
