
import {Routes, Route} from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import TodoPage from "./pages/TodoPage";
import NotFound from "./pages/NotFound";
import Completed from "./pages/Completed";



function App() {
  return (
   <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/todos" element={<TodoPage />} />
    <Route path="/completed" element={<Completed />} />
    <Route path="*" element={<NotFound />} />
   </Routes>
  )

}
export default App;