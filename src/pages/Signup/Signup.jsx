import { useState } from "react";
import { Link } from "react-router-dom";
import "./signup.css";

const Signup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setname] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Replace this with your backend API call
        console.log("Login submitted", { email, password, name });
    };
    return (
        <div className="Signup-container">
            <form onSubmit={handleSubmit} className="login-form">
                <h2></h2>
                <input
                    type="name"
                    placeholder="name"
                    value={name}
                    onChange={(e) => setname(e.target.value)}
                    required
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit">submit</button>
            </form>
            <p className="subheading">
                Already have an account? <Link to="/login">Log In</Link>
            </p>
        </div>
    );
};

export default Signup;