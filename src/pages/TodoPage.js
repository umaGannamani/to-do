import {useState, useEffect} from "react";
import Navbar from "../components/Navbar";
import Header from "../components/Header";
import TodoList from "../components/TodoList";
import AddTodo from "../components/AddTodo";
import {getTodos, saveTodos} from "../services/localStorageService";
import SearchFilter from "../components/SearchFilter";

function TodoPage() {
     const [todos, setTodos] = useState([]);
     const  [search, setSearch] = useState("");
     const [filter, setFilter] = useState("all");

     useEffect (() => {
      const storedTodos = getTodos();
      setTodos(storedTodos);
     }, []);

     useEffect(() => {
      saveTodos(todos);
     }, [todos]);

     const filteredTodos = todos.filter((todo) => {
        const todoText = (todo.todo ?? "").toLowerCase();
        const searchMatch = todoText.includes(search.toLowerCase());

        if (filter ==="completed") {
            return searchMatch && todo.completed;
        }
        if (filter ==="pending") {
            return searchMatch && !todo.completed;
        }
        return searchMatch;
     })

     const totalTodos = todos.length;
     const completedTodos = todos.filter((todo) => todo.completed).length;
     const pendingTodos = totalTodos - completedTodos;

    return (
        <div>
            <Navbar />
            <Header title ="TO-Do List" />
            <AddTodo 
            todos={todos}
            setTodos={setTodos} 
            />
            <SearchFilter 
            search={search}
            setSearch={setSearch}
            filter={filter}
            setFilter={setFilter}
            
            />
            <h3>total Todos: {totalTodos}</h3>
            <h3>completed Todos: {completedTodos}</h3>
            <h3>pending Todos: {pendingTodos}</h3>
            <h3>Showing Results: {filteredTodos.length}</h3>
            <TodoList 
                todos={filteredTodos}
                setTodos={setTodos}
            />
        </div>
    )

}
export default TodoPage;