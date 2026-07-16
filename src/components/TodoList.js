import TodoItems from "./TodoItems";

function TodoList ({todos}) {
    return (
        <div>
            {
                todos.map((todo) => {
                    return(
                    <TodoItems 
                    key ={todo.id}
                    todo={todo}
                    />
                    )
})
            }
        </div>

    );

};

export default TodoList;