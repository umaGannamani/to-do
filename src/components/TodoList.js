import TodoItems from "./TodoItems";

function TodoList ({todos, setTodos}) {
    if (todos.length ===0) {
        return (
            <div>
                <h2>No todos available</h2>
                <p>Try changing the search text or filter option</p>
            </div>
        )
    }
    return (
        <div>
            {
                todos.map((todo) => {
                    return(
                    <TodoItems 
                    key ={todo.id}
                    todo={todo}
                    todos={todos}
                    setTodos={setTodos}
                    />
                    )
})
            }
        </div>

    );

};

export default TodoList;