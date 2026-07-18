import {useState} from "react";

function TodoItems ({todo, todos, setTodos}) {
    const [editing, setEditing] = useState(false);
    const [text, setText] = useState(todo.todo);

    const deleteTodo = () => {
        const updatedTodos = todos.filter(item => item.id !== todo.id);
        setTodos(updatedTodos);
    };
    const toggleTodo = () => {
        const updatedTodos = todos.map((item) => 
            item.id === todo.id ? {
                ...item,
                completed: !item.completed
            } : item );
            setTodos(updatedTodos);
    };
    const saveTodo = () =>{
        if (text.trim() === "") return;
        const updatedTodos = todos.map((item) => 
        item.id === todo.id ? {
            ...item,
            todo: text, 
        } : item);
        setTodos(updatedTodos);
        setEditing(false);
    }

    return (
        <>
            {editing ? (
                <input 
                    value ={text}
                    onChange={(e) => setText(e.target.value)}
                />
            ) : (
                <h1>{todo.todo}</h1>
            )}
            <p>
                status: {
                    todo.completed ? <span>completed</span>
                    :
                    <span>Pending</span>
                }
            </p>

            <button onClick={toggleTodo}>
                {todo.completed ? "undo" : "complete"}
            </button>

            {editing ? (
                <button onClick={saveTodo}>save</button>
            ) : (
                <button onClick={() => setEditing(true)}>Edit</button>
            )}

            <button onClick={deleteTodo}>Delete</button>
        </>
    );

};

export default TodoItems;