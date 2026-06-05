import React, { useState } from 'react';
import './Auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate()
    const [error, seterror] = useState(null)
    const [form, setform] = useState({
        email: '',
        password: ""
    })

    const handleSubmit = async (e)=>{
        e.preventDefault()

        try {
            const res = await axios.post('http://localhost:5002/api/users/login', {
                email: form.email,
                password: form.password
            })

            const token = res.data.token
            if (token) {
                localStorage.setItem('token', token)
                navigate('/client')
                console.log(res.data);
                
            }
           
        } catch (error) {
            seterror(error.message)
        }
    }


  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">💬</div>
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Join our chat community today</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
            value={form.email}
              onChange={(e)=> setform({...form, email: e.target.value})}
              type="email"
              className="form-input"
              placeholder="you@example.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
            value={form.password}
              onChange={(e)=> setform({...form, password: e.target.value})}
              type="password"
              className="form-input"
              placeholder="Create a strong password"
            />
          </div>

          <button type="submit" className="auth-btn">
            Log In
          </button>
        </form>

        <p className="auth-footer">
         Don't have an account? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;