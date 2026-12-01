import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import netLogo from '../assets/netflix-logo.webp';
import './login.css';

function Signup() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSignup(event) {
    event?.preventDefault();
    setErrorMessage('');

    const trimmedEmail = email.trim();
    const trimmedUsername = username.trim();
    if (!trimmedEmail || !trimmedUsername || !password) {
      setErrorMessage('Please fill in email, username, and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await axios.post('http://localhost:5000/signup', {
        username: trimmedUsername,
        email: trimmedEmail,
        password,
      });
      alert(res.data?.message || 'Account created');
      navigate('/login');
    } catch (error) {
      setErrorMessage(
        error?.response?.data?.message ||
          'Unable to create account. Please make sure the backend server is running.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="details">
      <form className="loginname" onSubmit={handleSignup}>
        <div className="Netflix">
          <img src={netLogo} alt="Netflix" />
        </div>
        <h1 className="sign-in">Sign Up</h1>
        {errorMessage && <p className="auth-error">{errorMessage}</p>}
        <input
          type="email"
          placeholder="Enter Email id"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating Account...' : 'Sign Up'}
        </button>
        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
