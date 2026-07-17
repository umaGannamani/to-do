import TodoItems from "./TodoItems";

function TodoList ({todos, setTodos}) {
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