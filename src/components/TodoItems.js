function TodoItems ({todos}) {
    return (
        <div>
            <h2>{todos.title}</h2>
            <p>status: 
                {
                    todos.completed ? "Completed" : "Pending"
                }
            </p>
        </div>
    );

};
export default TodoItems;