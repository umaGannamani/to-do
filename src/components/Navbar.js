import {NavLink, useNavigate} from "react-router-dom";
import {useContext} from "react";
import {AuthContext} from "../context/AuthContext";

function Navbar() {
    const {logout} = useContext(AuthContext);
    const navigate = useNavigate();
    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/todos">Todos</NavLink>
            <NavLink to="/completed">Completed</NavLink>
            <button onClick= {handleLogout}>Logout</button>
        </nav>
    )

}
export default Navbar;