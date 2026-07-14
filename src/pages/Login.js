import {useNavigate} from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    const login =() =>{
        navigate("/dashboard");
    }
    return (
        <div>
            <h1>Login page</h1>
            <button onClick={login}>Login</button>
        </div>
    )

}
export default Login;