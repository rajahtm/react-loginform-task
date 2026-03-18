import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "../styles/login.css";

export const Login = () => {
  const [data, setdata] = useState({
    email: '',
    password: '',
  });

  const navigate = useNavigate();

  const loginhandler = async (e) => {
    e.preventDefault();

    try {
      // FIX 1: Access email from the 'data' object
      const response = await fetch(`http://localhost:5001/users?email=${data.email}`);
      
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const users = await response.json();
      console.log("Found users:", users);

      // FIX 2: Check if users array has content (> 0, not >= 0)
      if (users.length > 0) {
        const user = users[0];

        // FIX 3: Access password from 'data' object and check user object exists
        if (user.password === data.password) {
          console.log("Login Success!");
          localStorage.setItem("user", JSON.stringify(user));
          navigate('/profile');
        } else {
          alert("Wrong password!");
        }
      } else {
        // This runs if the array is empty []
        alert("No user found with this email!");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Could not connect to server. Make sure json-server is running on port 5001.");
    }
  };

  return (
    <div className='login-container'>
      <form className='login-form' onSubmit={loginhandler}>
        <div>
          <label htmlFor="email">Email Address</label>
          <input 
            type="email" 
            id="email" 
            value={data.email} 
            onChange={(e) => setdata({ ...data, email: e.target.value })} 
            required 
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input 
            type="password" 
            id="password" 
            value={data.password} 
            onChange={(e) => setdata({ ...data, password: e.target.value })} 
            required 
          />
        </div>
        <button className='login-btn' type='submit'>Login</button>
      </form>
    </div>
  );
};