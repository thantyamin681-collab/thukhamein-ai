import React, { useState } from 'react';

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('token', data.token);
        onLoginSuccess();
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Server ချိတ်ဆက်မှု မအောင်မြင်ပါ!");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-slate-900">
      <form onSubmit={handleLogin} className="bg-slate-800 p-8 rounded-xl shadow-lg w-96 text-white border border-slate-700">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-400">ThuKhaMein Admin</h2>
        {error && <p className="text-red-400 text-sm mb-4 text-center">{error}</p>}
        <div className="mb-4">
          <label className="block text-sm mb-1">Username</label>
          <input 
            type="text" 
            className="w-full p-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:border-blue-500"
            value={username} onChange={(e) => setUsername(e.target.value)} required 
          />
        </div>
        <div className="mb-6">
          <label className="block text-sm mb-1">Password</label>
          <input 
            type="password" 
            className="w-full p-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:border-blue-500"
            value={password} onChange={(e) => setPassword(e.target.value)} required 
          />
        </div>
        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 p-2.5 rounded font-semibold transition">
          Login ဝင်မည်
        </button>
      </form>
    </div>
  );
}