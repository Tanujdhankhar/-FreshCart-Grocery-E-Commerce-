import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { cartApi, wishlistApi } from '../services/api';

export default function LoginPage() {
  const { login } = useAuth();
  const { syncFromBackend } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      await syncFromBackend();
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf4] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <span className="text-2xl font-bold text-[#386641] tracking-tight">🌿 Verdant Market</span>
        </div>

        <h1 className="text-2xl font-bold text-[#1a2e1a] mb-1 text-center">Welcome back</h1>
        <p className="text-sm text-[#5a7a5a] text-center mb-6">Sign in to your account</p>

        {error && (
          <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1a2e1a] mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 border border-[#c8d8c8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#386641] text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1a2e1a] mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="••••••••"
              className="w-full px-4 py-2.5 border border-[#c8d8c8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#386641] text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#386641] hover:bg-[#2d5234] text-white font-semibold py-2.5 px-4 rounded-lg transition-colors disabled:opacity-60 mt-2"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="text-sm text-center text-[#5a7a5a] mt-6">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-[#386641] font-medium hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
