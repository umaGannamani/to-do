import Navbar from "../components/Navbar";
import {getTodos} from "../services/localStorageService";

function Dashboard() {
    const todos = getTodos();
    const completed = todos.filter(
        (todo) => todo.completed
    ).length;
    const pending = todos.length - completed;
    return (
        <div>
            <Navbar />
            <h1>Dashboard</h1>
            <p>total Todos: {todos.length}</p>
            <p>pending : {pending}</p>
            <p>completed: {completed} </p>
        </div>
    )

}
export default Dashboard;