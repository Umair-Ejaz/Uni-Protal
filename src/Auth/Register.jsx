import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    // Mock register: in real app post to backend
    // Redirect to login
    navigate("/login");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow p-8">
        <h2 className="text-center text-2xl font-bold text-blue-700 mb-4">Create an account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full border rounded px-3 py-2" required />
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full border rounded px-3 py-2" required />
          <input type="password" placeholder="Password" className="w-full border rounded px-3 py-2" required />
          <button type="submit" className="w-full bg-blue-700 text-white py-2 rounded">Register</button>
        </form>

        <p className="text-sm text-center mt-4">
          Already have an account? <a href="/login" className="text-blue-700 font-semibold">Login</a>
        </p>
      </div>
    </div>
  );
}
