import {NavLink} from "react-router-dom";
function Navbar() {
    return (
        <nav>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/todos">Todos</NavLink>
            <NavLink to="/completed">Completed</NavLink>
        </nav>
    )

}
export default Navbar;