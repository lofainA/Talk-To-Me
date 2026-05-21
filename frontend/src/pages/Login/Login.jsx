import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import "./login.css";

import { setUsername } from '../../features/user/userSlice.js';

const Login = ({ socket }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [loginUsername, setLoginUsername] = useState("");
    const [loginPassword, setLoginPassword] = useState("");

    const [regUsername, setRegUsername] = useState("");
    const [regPassword, setRegPassword] = useState("");

    const handleLogin = async () => {
        console.log("Attempting login with:", loginUsername);

        socket.emit("login", { username: loginUsername, password: loginPassword });

        await socket.once("login_response", (response) => {
            console.log("Login response received:", response);
            if (response.success) {
                const data = { username: loginUsername };
                dispatch(setUsername({ username: loginUsername, socketId: socket.id }));
                navigate("/join");
            } else {
                alert(response.message);
            }
        });
    };

    const handleSignUp = async () => {
        console.log("Attempting registration with:", regUsername);

        socket.emit("register", { username: regUsername, password: regPassword });

        await socket.once("register_response", (response) => {
            console.log("Registration response received:", response);
            if (response.success) {
                const data = { username: regUsername };
                dispatch(setUsername({ username: regUsername, socketId: socket.id }));
                navigate("/join");
            } else {
                alert(response.message);
            }
        });
    };

    return (
        <div className="login-container"> 
            <div className="login-form">
                <h2>Login</h2>
                <input
                    placeholder='Username'
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                />
                <input
                    placeholder="Password"
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                />
                <button onClick={() => handleLogin()}>
                    Login
                </button>
            </div>
            <hr />
            <div className="signup-form">
                <h2>Sign Up</h2>
                <input
                    placeholder='Username'
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                />
                <input
                    placeholder="Password"
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                />
                <button onClick={() => handleSignUp()}>
                    Sign Up
                </button>
            </div>
        </div>
    );
}

export default Login;