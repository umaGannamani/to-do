import TodoItems from "./TodoItems";

function TodoList ({todos}) {
    return (
        <div>
            {
                todos.map((todos) => (
                    <TodoItems 
                    key ={todos.id}
                    todos={todos}
                    />
                ))
            }
        </div>

    );

};

export default TodoList;