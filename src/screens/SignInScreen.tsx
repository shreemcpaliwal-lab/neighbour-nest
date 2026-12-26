import { useState } from 'react';
import { Home, Mail, Lock, User as UserIcon, Sparkles } from 'lucide-react';

const ACCOUNTS_KEY = 'nest-accounts';
const SESSION_KEY = 'nest-session';

interface StoredAccount {
  name: string;
  email: string;
  password: string;
}

export function readSession(): boolean {
  try {
    return window.localStorage.getItem(SESSION_KEY) === 'active';
  } catch {
    return false;
  }
}

function readAccounts(): StoredAccount[] {
  try {
    return JSON.parse(window.localStorage.getItem(ACCOUNTS_KEY) ?? '[]') as StoredAccount[];
  } catch {
    return [];
  }
}

export function SignInScreen({ onSignedIn }: { onSignedIn: () => void }) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const finish = () => {
    try {
      window.localStorage.setItem(SESSION_KEY, 'active');
    } catch {
      /* private mode */
    }
    onSignedIn();
  };

  const submit = () => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setError('Please fill in all fields.');
      return;
    }
    const accounts = readAccounts();
    if (mode === 'signup') {
      if (!name.trim()) {
        setError('Please enter your name.');
        return;
      }
      if (password.length < 4) {
        setError('Password must be at least 4 characters.');
        return;
      }
      if (accounts.some((account) => account.email === cleanEmail)) {
        setError('An account with this email already exists. Try logging in.');
        return;
      }
      accounts.push({ name: name.trim(), email: cleanEmail, password });
      try {
        window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      } catch {
        /* private mode */
      }
      finish();
      return;
    }
    const account = accounts.find(
      (entry) => entry.email === cleanEmail && entry.password === password
    );
    if (!account) {
      setError('No account matches that email and password.');
      return;
    }
    finish();
  };

  const inputClass =
    'w-full rounded-xl bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-primary';

  return (
    <div className="flex h-full flex-col overflow-y-auto px-6 py-10">
      <div className="flex flex-col items-center pt-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-primary shadow-card">
          <Home className="h-8 w-8 text-white" />
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">Nest</h1>
        <p className="mt-1 text-sm text-slate-500">
          Your neighbourhood, one tap away
        </p>
      </div>

      <div className="mt-8 flex rounded-xl bg-slate-200/70 p-1">
        {(
          [
            ['login', 'Log In'],
            ['signup', 'Sign Up'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setMode(key);
              setError('');
            }}
            className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-colors ${
              mode === key ? 'bg-white text-primary shadow-soft' : 'text-slate-500'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="nest-pop mt-5 space-y-3">
        {mode === 'signup' && (
          <div className="relative">
            <UserIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Full name"
              className={inputClass}
            />
          </div>
        )}
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email"
            type="email"
            className={inputClass}
          />
        </div>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            type="password"
            onKeyDown={(event) => {
              if (event.key === 'Enter') submit();
            }}
            className={inputClass}
          />
        </div>

        {error && (
          <p className="rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-600">
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={submit}
          className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-white shadow-soft transition-transform active:scale-[0.99]"
        >
          {mode === 'login' ? 'Log In' : 'Create Account'}
        </button>
      </div>

      <div className="mt-auto pt-8 pb-4">
        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-slate-200" />
          <span className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
            Just exploring?
          </span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>
        <button
          type="button"
          onClick={finish}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-primary-100 bg-primary-50 py-3 text-sm font-semibold text-primary-600 transition-colors hover:bg-primary-100"
        >
          <Sparkles className="h-4 w-4" />
          Continue with demo account — Rohan Kapoor
        </button>
        <p className="mt-2 text-center text-[11px] text-slate-400">
          Opens the app pre-loaded with the Cedarwood Greens community
        </p>
      </div>
    </div>
  );
}
