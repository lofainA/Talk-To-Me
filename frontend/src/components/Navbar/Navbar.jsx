import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import "./navbar.css";
import { setUsername } from "../../features/user/userSlice";

const Navbar = ({ socket }) => {
    const { username } = useSelector((state) => state.user);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(setUsername({ username: "", socketId: "" }));
        navigate("/");
        socket.disconnect();
    };

    useEffect(() => {
        console.log("Username in Navbar:", username);
    }, [username]);

    return (
        <nav className="navbar">
            <div className="Profile">
                <h3>{username}</h3>
            </div>
            <h3>TalkToMe</h3>
            <button onClick={handleLogout} className="logout-button">
                Logout
            </button>
        </nav>
    )
};

export default Navbar;