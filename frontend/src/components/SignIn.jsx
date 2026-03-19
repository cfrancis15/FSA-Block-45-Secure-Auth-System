import { useState } from 'react';

/**
 * SignIn form. On success, displays role-based welcome message
 * (e.g. "Welcome Admin" or "Welcome Customer").
 */
export default function SignIn({ onSwitchToSignUp }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [welcome, setWelcome] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setWelcome(null);
    setLoading(true);

    try {
      const { signIn } = await import('../api/auth.js');
      const data = await signIn({ email, password });
      setWelcome(data.message);
      setEmail('');
      setPassword('');
    } catch (err) {
      const text = err.response?.data?.message || err.message || 'Login failed';
      setMessage({ type: 'error', text });
    } finally {
      setLoading(false);
    }
  }

  if (welcome) {
    return (
      <div className="card welcome">
        <h2>{welcome}</h2>
        <p>You have successfully signed in.</p>
        <button type="button" onClick={() => setWelcome(null)}>
          Sign out (back to form)
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Sign In</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            autoComplete="email"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your password"
            required
            autoComplete="current-password"
          />
        </label>
        {message.text && (
          <div className={`message ${message.type}`} role="alert">
            {message.text}
          </div>
        )}
        <button type="submit" disabled={loading}>
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
      <p className="switch">
        Don&apos;t have an account?{' '}
        <button type="button" className="link" onClick={onSwitchToSignUp}>
          Sign Up
        </button>
      </p>
    </div>
  );
}

