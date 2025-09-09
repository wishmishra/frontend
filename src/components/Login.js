// src/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {

    const response = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const result = await response.json();
    localStorage.setItem("token", result.token);
    localStorage.setItem("user", JSON.stringify(result.user));

    if (response.ok) {
      alert("Login successful!");

      navigate("/dashboard"); // or wherever you want to go next
    } else {
      alert(result.error || "Login failed");
    }
  };

  return (
    <div className="login">
      <h2>Login</h2>
      <input
        type="text"
        className="textbox"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter Email"
      /><br />
      <input
        type="password"
        className="textbox"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter Password"
      /><br />
      <input
        type="submit"
        value="Login"
        onClick={handleLogin}
        className="button"
      />
    </div>
  );
}

export default Login;