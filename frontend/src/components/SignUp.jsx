import { useState } from 'react';

/**
 * SignUp form for Admin and Customer registration.
 * Uses email, password, and role (admin/customer).
 */
export default function SignUp({ onSuccess, onSwitchToSignIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setLoading(true);

    try {
      const { signUp } = await import('../api/auth.js');
      await signUp({ email, password, role });
      setMessage({ type: 'success', text: 'Registration successful! You can sign in now.' });
      setEmail('');
      setPassword('');
      if (onSuccess) onSuccess();
    } catch (err) {
      const text = err.response?.data?.message || err.message || 'Registration failed';
      setMessage({ type: 'error', text });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2>Sign Up</h2>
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
            placeholder="Min 6 characters"
            minLength={6}
            required
            autoComplete="new-password"
          />
        </label>
        <label>
          Role
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        {message.text && (
          <div className={`message ${message.type}`} role="alert">
            {message.text}
          </div>
        )}
        <button type="submit" disabled={loading}>
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>
      <p className="switch">
        Already have an account?{' '}
        <button type="button" className="link" onClick={onSwitchToSignIn}>
          Sign In
        </button>
      </p>
    </div>
  );
}

