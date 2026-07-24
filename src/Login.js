import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import the hook
import "./Login.css";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate(); // Initialize the hook

    const handleLogin = (e) => {
        e.preventDefault();

        // Basic validation
        if (!email) {
            setError("Email is required.");
            return;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        if (!password) {
            setError("Password is required.");
            return;
        } else if (password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        setError("");

        // Simulate login success and navigate to home page
        navigate("/home"); // Redirect to the home page
    };

    return (
        <div className="login">
            <h1>Login</h1>
            <form onSubmit={handleLogin}>
                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <br />
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <br />
                </div>
                {error && <p className="error">{error}</p>}
                <button  className="btn" type="submit">Login</button>
            </form>
        </div>
    );
}
