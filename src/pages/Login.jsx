import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckSquare } from 'lucide-react';
import '../styles/auth.css';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleLogin(e) {
    e.preventDefault();

    // Temporary frontend demonstration
    if (email.trim() && password.trim()) {
      setError('');
      navigate('/dashboard');
    } else {
      setError('Please enter your email and password.');
    }
  }

  return (
    <div className="auth-page">

      <div className="auth-brand">
        <CheckSquare size={28} />
        <span>TaskFlow</span>
      </div>

      <div className="auth-card">

        <p className="auth-label">WELCOME BACK</p>

        <h1>Get things done.</h1>

        <p className="auth-description">
          Sign in to organize your work and stay productive.
        </p>

        <form onSubmit={handleLogin}>

          {error && <p className="auth-error" role="alert">{error}</p>}

          <label htmlFor="login-email">Email address</label>

          <input
            id="login-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            required
          />

          <label htmlFor="login-password">Password</label>

          <input
            id="login-password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError('');
            }}
            required
          />

          <button type="submit" className="auth-button">
            Sign In <ArrowRight size={18} />
          </button>

        </form>

        <p className="auth-footer">
          Don't have an account?
          <Link to="/register"> Create account</Link>
        </p>

      </div>

      <p className="auth-bottom">
        PLAN YOUR WORK. OWN YOUR DAY.
      </p>

    </div>
  );
}

export default Login;
