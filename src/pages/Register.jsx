import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckSquare } from 'lucide-react';
import '../styles/auth.css';

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleRegister(e) {
    e.preventDefault();

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    setError('');
    // Backend registration will be connected later
    navigate('/login');
  }

  return (
    <div className="auth-page">

      <div className="auth-brand">
        <CheckSquare size={28} />
        <span>TaskFlow</span>
      </div>

      <div className="auth-card">

        <p className="auth-label">GET STARTED</p>

        <h1>Create your account.</h1>

        <p className="auth-description">
          Start organizing your tasks and achieving your goals.
        </p>

        <form onSubmit={handleRegister}>

          {error && <p className="auth-error" role="alert">{error}</p>}

          <label htmlFor="register-name">Full name</label>

          <input
            id="register-name"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            required
          />

          <label htmlFor="register-email">Email address</label>

          <input
            id="register-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            required
          />

          <label htmlFor="register-password">Password</label>

          <input
            id="register-password"
            type="password"
            placeholder="Minimum 8 characters"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError('');
            }}
            minLength={8}
            required
          />

          <button type="submit" className="auth-button">
            Create Account <ArrowRight size={18} />
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?
          <Link to="/login"> Sign in</Link>
        </p>

      </div>

      <p className="auth-bottom">
        PLAN YOUR WORK. OWN YOUR DAY.
      </p>

    </div>
  );
}

export default Register;
