import {useNavigate} from "react-router-dom";
import {useContext, useState} from "react";
import {AuthContext} from "../context/AuthContext";


function Login() {
    const navigate = useNavigate();
    const {login} =useContext(AuthContext);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const handleLogin = () => {
        if (username === "admin" && password === "1234") {
            login();
            navigate("/dashboard");
        } else {
            alert("Invalid username or password");
        }
    };
    return (
        <div>
            <h1>Login page</h1>
            <input 
            placeholder = "Username"
            value={username}
            onChange={ (e)=> setUsername(e.target.value)} />
            <br /> <br />
            <input 
            type="password"
            placeholder = "Password"
            value = {password}
            onChange= {(e) => setPassword(e.target.value)} />
            <br />  <br />
             <button onClick={handleLogin}>Login</button>
        </div>
    )

}
export default Login;