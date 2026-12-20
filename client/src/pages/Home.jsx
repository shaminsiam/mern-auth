import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:5000/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUser(res.data))
      .catch(() => {
        localStorage.removeItem("token");
        window.location.href = "/login";
      });
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-page p-4 font-sans">
      <div className="w-full max-w-sm rounded-xl bg-white p-6 text-center shadow-lg">
        <h2 className="mb-6 text-2xl font-semibold text-gray-800">
          Welcome {user?.name}
        </h2>
        <button
          onClick={logout}
          className="h-11 w-full rounded-md bg-brand text-sm font-medium text-white transition hover:opacity-90"
        >
          Logout
        </button>
      </div>
    </div>
  );
}