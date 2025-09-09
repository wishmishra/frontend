import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Nav = () => {
    const auth = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate();
    const logout = async () => {
        const token = localStorage.getItem("token");
        if (token) {
            try {
                await fetch("http://localhost:5000/api/logout", {
                    method: "POST",
                    headers: { "Authorization": `Bearer ${token}` }
                });
            } catch (err) {
                console.error("Logout API failed:", err);
            }
        }
        localStorage.clear();
        navigate("/login");
    };

    return (
        <div>
            <ul className='nav-ul'>
                <li><Link to="/">Home</Link> </li>
                <li><Link to="/product">Product</Link></li>
                <li><Link to="/list-product">List Product</Link></li>

                <li><Link to="/profile">Profile</Link></li>
                {
                    auth
                        ? <li><Link onClick={logout} to="/login">Logout ({auth.name} (id: {auth.id}))
                        </Link></li>
                        : <>
                            <li><Link to="/register">Sign Up</Link></li>
                            <li><Link to="/login">Login</Link></li>
                        </>
                }
                
                <li><Link to="/mailForm">Contact Us</Link></li>
            </ul>
        </div>
    )
}

export default Nav;