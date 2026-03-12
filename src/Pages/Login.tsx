import { useState, FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    // Required fields
    if (!email || !password) {
      setError("All fields are required.");
      return;
    }

    // Basic email format validation
    if (!email.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }

    // Static login credentials
    if (email.toLowerCase() !== "user@test.com" || password !== "password123") {
      setError("Invalid email or password.");
      return;
    }

    // Success: simulate login
    localStorage.setItem("token", "fake-jwt-token");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#8f96d8] p-6">
      <div className="w-full max-w-6xl flex rounded-3xl overflow-hidden shadow-2xl">
        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col justify-center flex-1 bg-gradient-to-br from-[#0a1c4a] to-[#06143a] text-white p-12 relative">
          <div className="absolute w-96 h-96 bg-indigo-500/20 rounded-full -top-20 -left-20 blur-3xl"></div>
          <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full bottom-0 right-0 blur-3xl"></div>

          <div className="relative z-10">
            <h1 className="text-3xl font-bold mb-6">Syncly</h1>
            <h2 className="text-4xl font-bold leading-tight">Login into <br /> your account</h2>
            <p className="text-gray-300 mt-4">Manage and book your appointments easily.</p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1 bg-gray-100 flex items-center justify-center p-10">
          <div className="bg-white rounded-xl shadow-md p-8 w-full max-w-md">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm text-gray-500">Email</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="w-full mt-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm text-gray-500">Password</label>
                <input
                  type="password"
                  placeholder="Your password"
                  className="w-full mt-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}

              <div className="flex items-center justify-between mt-4">
                <p className="text-sm text-gray-500">
                  Don’t have an account?{" "}
                  <Link to="/register" className="text-indigo-600 font-semibold">Sign up</Link>
                </p>
                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;