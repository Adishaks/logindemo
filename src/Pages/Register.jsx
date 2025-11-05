import React, { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(` Welcome, ${email}! You have successfully registered.`);
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "400px" }}>
        <h2 className="text-center mb-4 text-primary">Registration Form</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label"> Email address </label>
            <input onChange={(e) => setEmail(e.target.value)} type="email" className="form-control" placeholder="Enter your email" value={email} required />
          </div>

          <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="form-label"> Password </label>
            <input type="password" className="form-control" placeholder="Enter your password" required />  </div>

          <div className="mb-3 form-check">
            <input type="checkbox" className="form-check-input" id="check" />
            <label className="form-check-label" htmlFor="check">     Remember me   </label>
          </div>

          <button type="submit" className="btn btn-primary w-100"> Submit </button>

          <Link to="/" className="btn btn-secondary w-100 mt-3">   Back to Login </Link>
        </form>
      </div>
    </div>
  );
}

export default Register;
