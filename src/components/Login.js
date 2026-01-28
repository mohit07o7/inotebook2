import React from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from '../config';

const Login = () => {
  const navigate = useNavigate();

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {  
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: e.target.email.value, 
          password: e.target.password.value
        })
      });
      const json = await response.json();
      console.log("Login response:", json);
      
      if (json.success) {
        // Save auth token
        localStorage.setItem('token', json.authtoken);
        alert("Login successful!");
        navigate('/');
      } else {
        alert("Invalid credentials: " + (json.error || "Login failed"));
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Error logging in. Please check if backend is running.");
    }
  }
  
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body p-5">
              <h2 className="card-title text-center mb-4">Login to iNotebook</h2>
              <form onSubmit={handlesubmit}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email address</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    id="email" 
                    name="email" 
                    placeholder="Enter your email"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input 
                    type="password" 
                    className="form-control" 
                    id="password" 
                    name="password"
                    placeholder="Enter your password"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100 mt-3">Login</button>
              </form>
              <div className="text-center mt-3">
                <p>Don't have an account? <a href="/signup">Sign up here</a></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login;
