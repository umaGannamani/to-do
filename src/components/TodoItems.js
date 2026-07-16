function TodoItems ({todo}) {
    return (
        <div>
            <h2 style ={{textDecoration: todo.completed ? "line-through" : "none"}}
            >{todo.todo}</h2>
            <p> status :
                {
                    todo.completed ? "Completed" : "Pending"
                }
            </p>
            <p> User Id: {todo.userId} </p>
        </div>
    );

};
export default TodoItems;