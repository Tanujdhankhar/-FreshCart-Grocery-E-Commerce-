import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const { syncFromBackend } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      await syncFromBackend();
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
      if (err.response?.data?.errors) {
        setError(err.response.data.errors.map((e) => e.message).join(' '));
      }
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

        <h1 className="text-2xl font-bold text-[#1a2e1a] mb-1 text-center">Create your account</h1>
        <p className="text-sm text-[#5a7a5a] text-center mb-6">Join the Verdant Harvest Club</p>

        {error && (
          <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1a2e1a] mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              minLength={2}
              placeholder="Eleanor Vance"
              className="w-full px-4 py-2.5 border border-[#c8d8c8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#386641] text-sm"
            />
          </div>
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
              minLength={8}
              placeholder="Min 8 chars, 1 uppercase, 1 number"
              className="w-full px-4 py-2.5 border border-[#c8d8c8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#386641] text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1a2e1a] mb-1">Confirm Password</label>
            <input
              type="password"
              name="confirm"
              value={form.confirm}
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
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p className="text-sm text-center text-[#5a7a5a] mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-[#386641] font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
