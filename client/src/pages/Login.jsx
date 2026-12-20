import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import PasswordInput from "../components/PasswordInput";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      window.location.href = "/";
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-page p-4 font-sans">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-xl bg-white p-6 shadow-lg"
      >
        <h2 className="mb-6 text-center text-2xl font-semibold text-gray-800">
          Login
        </h2>

        {error && (
          <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-center text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="space-y-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            required
            className="h-11 w-full rounded-md border border-gray-300 px-3 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-brand"
          />

          <PasswordInput
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />
        </div>

        <div className="mt-3 text-center">
          <a href="#" className="text-xs text-brand hover:underline">
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          className="mt-5 h-11 w-full rounded-md bg-brand text-sm font-medium text-white transition hover:opacity-90"
        >
          Login
        </button>

        <p className="mt-4 text-center text-xs text-gray-700">
          Don't have an account?{" "}
          <Link to="/signup" className="text-brand hover:underline">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}