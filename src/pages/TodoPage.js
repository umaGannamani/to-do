import {useState} from "react";
import Navbar from "../components/Navbar";
import Header from "../components/Header";
import AddTodo from "../components/AddTodo";
import TodoList from "../components/TodoList";

function TodoPage() {
     const [todos, setTodos] = useState([
    {
      id:1,
      title: "Learn React",
      completed: false
    },
    {
      id:2,
      title: "Learn JavaScript",
      completed: true
    },
    {
    id:3,
    title: "Build to-do app",
    completed: false
    },
    {
      id:4,
      title: "Learn HTMl",
      completed: true
    }
  ]);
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