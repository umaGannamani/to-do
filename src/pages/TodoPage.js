import {useState, useEffect} from "react";
import Navbar from "../components/Navbar";
import Header from "../components/Header";
import TodoList from "../components/TodoList";
import {fetchTodos} from "../services/todoService";

function TodoPage() {
     const [todos, setTodos] = useState([]);
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState("");
     useEffect(() => {
      loadTodos();
     }, []);
     const loadTodos = async () => {
      try {
        setLoading(true);
        const data = await fetchTodos();
        setTodos(data);
      }
      catch (error) {
        setError(error.message);
      }
      finally {
        setLoading(false);
      }
     }
     if (loading) {
      return <h2>Loading Todos ...</h2>
     }
     if (error) {
      return <h2>Error: {error}</h2>
     }
    return (
        <div>
            <Navbar />
            <Header title ="TO-Do List" />
            <TodoList 
                todos={todos}
            />
        </div>
    )

}
export default TodoPage;