import { useState } from 'react';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import './App.css';

export default function App() {
  const [view, setView] = useState('signin');

  return (
    <main className="app">
      <h1>Login App</h1>
      <p className="subtitle">Admin &amp; Customer authentication</p>
      {view === 'signup' ? (
        <SignUp onSwitchToSignIn={() => setView('signin')} />
      ) : (
        <SignIn onSwitchToSignUp={() => setView('signup')} />
      )}
    </main>
  );
}

