import { useState, useContext } from "react";
import { useNavigate, Navigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(false);
    const { user, login } = useContext(AuthContext);
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (login(username.trim(), password)) {
            navigate("/posts");
        }
        else {
            setError(true);
        }
    }

    if (user) {
        return <Navigate to="/posts" replace />;
    }

    return (
        <div className="login-page">
            <h1>Login</h1>
            <p>Login to your account to access all blog features.</p>

            <form onSubmit={handleSubmit}>
                <label htmlFor="username">Username:</label>
                <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <label htmlFor="password">Password:</label>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                {error && (
                    <p className="error">Invalid username or password.</p>
                )}
                <button type="submit">Login</button>
            </form>
        </div>
    );
}