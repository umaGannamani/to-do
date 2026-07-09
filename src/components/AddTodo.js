import {useState} from "react";
function AddTodo({todos, setTodos}) {
    const [input, setInput] = useState("");
    const addTodo = () => {
        if (input ==="") return;
        const newTodo= {
            id:Date.now(),
            title: input,
            completed: false
        };
        setTodos([...todos, newTodo]);
        setInput("");
    }
    return (
        <div>
            <input 
            type="text"
            value={input}
            placeholder="Enter Todo"
            onChange={(e) =>setInput(e.target.value)} 
            />
            <button onClick={addTodo}>Add</button>
        </div> 
    )

}
export default AddTodo;