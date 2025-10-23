import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    // Mock login: accept any credentials
    // In real app, call backend API, set auth token, etc.
    // Here we redirect to student dashboard for demonstration
    if (email.includes("@")) {
      // if email contains 'admin' go to admin dashboard (demo)
      if (email.includes("admin")) {
        navigate("/admin/dashboard");
      } else {
        navigate("/student/dashboard");
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow p-8">
        <h2 className="text-center text-2xl font-bold text-blue-700 mb-4">Sign in to your account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full border rounded px-3 py-2" required />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full border rounded px-3 py-2" required />
          <button type="submit" className="w-full bg-blue-700 text-white py-2 rounded">Login</button>
        </form>

        <p className="text-sm text-center mt-4">
          Don't have an account? <Link to="/register" className="text-blue-700 font-semibold">Register</Link>
        </p>
      </div>
    </div>
  );
}
