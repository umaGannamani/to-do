function TodoItems ({todo, todos, setTodos}) {
    const toggleTodo =(id) =>{
        const updatedTodos=todos.map((todo)=>{
            if (todo.id ===id) {
                return{
                    ...todo, completed:!todo.completed
                }
            }
            return todo;
        })
        setTodos(updatedTodos);
    }
    const deleteTodo=(id) =>{
        const newTodos=todos.filter((todo) =>todo.id !==id);
        setTodos(newTodos);
    }
    return (
        <div>
            <h2 style ={{textDecoration: todo.completed ? "line-through" : "none"}}
            >{todo.title}</h2>
            <div>
                <button onClick={() => toggleTodo(todo.id)}>
                    complete
                </button>
                <button onClick={() => deleteTodo(todo.id)}>
                    delete
                </button>
            </div>
            
        </div>
    );

};
export default TodoItems;