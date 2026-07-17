import {useState, useEffect} from "react";
import Navbar from "../components/Navbar";
import Header from "../components/Header";
import TodoList from "../components/TodoList";
import AddTodo from "../components/AddTodo";
import {getTodos, saveTodos} from "../services/localStorageService";

function TodoPage() {
     const [todos, setTodos] = useState([]);

     useEffect (() => {
      const storedTodos = getTodos();
      setTodos(storedTodos);
     }, []);

     useEffect(() => {
      saveTodos(todos);
     }, [todos]);

    return (
        <div>
            <Navbar />
            <Header title ="TO-Do List" />
            <AddTodo 
            todos={todos}
            setTodos={setTodos} 
            />
            <TodoList 
                todos={todos}
                setTodos={setTodos}
            />
        </div>
    )

}
export default TodoPage;