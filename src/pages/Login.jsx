import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import netLogo from '../assets/netflix-logo.webp';
import './login.css';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleLogin(event) {
    event?.preventDefault();
    setErrorMessage('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage('Please enter both email and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await axios.post('http://localhost:5000/login', {
        email: trimmedEmail,
        password,
      });

      if (res.data?.user) {
        localStorage.setItem('user', JSON.stringify(res.data.user));
      }
      navigate('/home');
    } catch (error) {
      setErrorMessage(
        error?.response?.data?.message ||
          'Unable to log in. Please check your credentials and backend server.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="details">
      <form className="loginname" onSubmit={handleLogin}>
        <div className="Netflix">
          <img src={netLogo} alt="Netflix" />
        </div>
        <h1 className="sign-in">Sign In</h1>
        {errorMessage && <p className="auth-error">{errorMessage}</p>}
        <input
          type="email"
          placeholder="Enter Email id"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Signing In...' : 'Login'}
        </button>
        <p className="auth-switch">
          New to Netflix? <Link to="/signup">Sign up now</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
