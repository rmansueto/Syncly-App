import { useState, FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    // Required fields
    if (!username || !email || !password || !confirmPassword) {
      setError("All fields are required.");
      return;
    }

    // Username length
    if (username.length < 3) {
      setError("Username must be at least 3 characters.");
      return;
    }

    // Email validation
    if (!email.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }

    // Password length
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // Password match
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Static existing users
    const existingUsers = ["admin", "testuser"];
    if (existingUsers.includes(username.toLowerCase())) {
      setError("Username already exists.");
      return;
    }

    const existingEmails = ["test@test.com", "admin@test.com"];
    if (existingEmails.includes(email.toLowerCase())) {
      setError("Email is already registered.");
      return;
    }

    // Success: simulate registration
    localStorage.setItem("token", "fake-jwt-token");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#8f96d8] p-6">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Syncly Registration</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            className="w-full border p-3 rounded-lg"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border p-3 rounded-lg"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border p-3 rounded-lg"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full border p-3 rounded-lg"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm mt-5">
          Already registered?{" "}
          <Link to="/" className="text-indigo-600 font-semibold">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;