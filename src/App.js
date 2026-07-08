import Header from "./components/Header";
import TodoList from "./components/TodoList";

function App() {
  const todos =[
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
  ];
  return (
    <div>
      <Header 
      title="To-Do List"
      />
      <TodoList 
      todos ={todos}
      />
    </div>
  )

}
export default App;