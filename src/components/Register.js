import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


function Register(){
    const [name, setName]=useState("");
    const [email, setEmail]=useState("");
    const [password, setPassword]=useState("");
    const navigate = useNavigate();
    const collectData = async () => {
        if (!name || !email || !password) {
            alert("All fields are required");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/api/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            const result = await response.json();
            console.log(result);

            if (response.ok) {
                alert("User registered successfully!");
                setName("");
                setEmail("");
                setPassword("");
                navigate("/login");
            } else {
                alert(result.error || "Registration failed");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Something went wrong");
        }
    };

    return (
        <div className="register">
            <h2>Register</h2>
            <input type="text" className="textbox" 
            value={name} onChange={(e)=>setName(e.target.value)} placeholder="Enter Name" /> <br/>

            <input type="text" className="textbox" 
            value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Enter Email" /> <br/>

            <input type="password" className="textbox" 
            value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Enter Password" /> <br/>

            <input type="submit" value="Register" onClick={collectData} className="button"/>
        </div>
    )
}
export default Register;