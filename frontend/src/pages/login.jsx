import { useState } from 'react'
import './login.css'

function Login() {
  const [isLogin, setIsLogin] = useState(true)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const handleSubmit = async (e) => {
  e.preventDefault();

  const url = isLogin
    ? "http://localhost:5000/api/auth/login"
    : "http://localhost:5000/api/auth/register";

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        password
      })
    });

    const data = await response.json();
    if (!response.ok) {
      alert(data.message || "Login failed");
    } else {
      alert(data.message || "Success!");

      if (isLogin) {
        window.location.href = "/";
      }
    }

    
  } catch (error) {
    alert("Cannot connect to backend");
  }
};

  return (
    <div className="auth-container">
      <div className="auth-box">

        <h1>ShopSphere</h1>

        <h2>{isLogin ? 'Welcome Back!' : 'Create Account'}</h2>
        <form onSubmit={handleSubmit}>
        
          {!isLogin && (
            <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            />
            
          )}

          <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          />

          <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          />

          <button type="submit">
            {isLogin ? 'Login' : 'Register'}
          </button>

        </form>

        <p>
          {isLogin ? "Don't have an account?" : 'Already registered?'}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? ' Register' : ' Login'}
          </span>
        </p>

      </div>
    </div>
  )
}

export default Login