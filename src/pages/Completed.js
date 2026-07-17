import Navbar from "../components/Navbar";
import {getTodos} from "../services/localStorageService";


function Completed() {
    const todos = getTodos();
    const completedTodos = todos.filter((todo) => todo.completed);

    return (
        <div>
            <Navbar />
            <h1>Completed Todos</h1>
            {
                completedTodos.map((todo) => (
                    <p key={todo.id}>{todo.todo}</p>
                ))
            }
        </div>
    )

}
export default Completed;