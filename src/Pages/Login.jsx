import React, { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert(` Login Successfull, ${username || "User"}!!`);
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "400px" }}>
        <h2 className="text-center mb-4 text-primary">Login Form</h2>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input onChange={(e) => setUsername(e.target.value)} type="text" className="form-control" placeholder="Enter your username" value={username} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input onChange={(e) => setEmail(e.target.value)} type="email" className="form-control" placeholder="Enter your email" value={email} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" placeholder="Enter your password" required />
          </div>

          <button type="submit" className="btn btn-primary w-100">   Log In </button>

          <Link to="/register" className="btn btn-secondary w-100 mt-3">  Go to Register</Link>
        </form>
      </div>
    </div>
  );
}

export default Login;
