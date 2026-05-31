import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import "./login.css";
import logo from "../../assets/logo.png";

import { setUsername } from '../../features/user/userSlice.js';
import InputField from "../../components/InputField/InputField.jsx";
import ColoredButton from "../../components/ColoredButton/ColoredButton.jsx";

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
            <img 
                className="landing-logo"
                src={logo} alt="Logo" />
            <div className="forms-container">
                <div className="form login-form">
                    <div className="form-heading">Login</div>
                    <div className="input-group">
                        <InputField
                            placeholder='Username'
                            value={loginUsername}
                            onChange={(e) => setLoginUsername(e.target.value)}
                            style="unfilled"
                        />
                        <InputField
                            placeholder="Password"
                            type="password"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            style="unfilled"
                        />
                    </div>
                    <ColoredButton 
                        text="Login" 
                        onClick={handleLogin} 
                        color="cyan" 
                        size="medium" 
                    />
                </div>

                <div className="form signup-form">
                    <div className="form-heading">Sign Up</div>
                    <div className="input-group">
                        <InputField 
                            placeholder='Username'
                            value={regUsername}
                            onChange={(e) => setRegUsername(e.target.value)}
                            style="filled"
                        />
                        <InputField
                            placeholder="Password"
                            type="password"
                            value={regPassword}
                            onChange={(e) => setRegPassword(e.target.value)}
                            style="filled"
                        />
                    </div>
                    <ColoredButton 
                        text="Sign Up" 
                        onClick={handleSignUp} 
                        color="yellow" 
                        size="medium" 
                    />
                </div>
            </div>
        </div>
    );
}

export default Login;