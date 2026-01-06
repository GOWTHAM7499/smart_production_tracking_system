import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Signup.css";
import API_BASE_URL from "../config/api";

function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async () => {
    setError("");

    // 🔹 Validation
    if (!email || !username || !password) {
      setError("All fields are required");
      return;
    }

    try {
      const response = await fetch(
       `${API_BASE_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            username,
            password, // ✅ plain password (same stored in DB)
          }),
        }
      );

      if (!response.ok) {
        const msg = await response.text();
        setError(msg || "Signup failed");
        return;
      }

      alert("Signup successful! Please login.");
      navigate("/", { replace: true });

    } catch (err) {
      setError("Server error. Please try again later.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Create Account</h1>
        <p>Please fill your details</p>

        {error && <p className="error-text">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-btn" onClick={handleSignup}>
          Sign Up
        </button>

        <p className="signup-text">
          Already have an account?{" "}
          <span onClick={() => navigate("/")}>Login</span>
        </p>
      </div>
    </div>
  );
}

export default Signup;
