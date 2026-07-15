
import {Routes, Route} from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import TodoPage from "./pages/TodoPage";
import NotFound from "./pages/NotFound";
import Completed from "./pages/Completed";
import ProtectedRoute from "./components/ProtectedRoute";



function App() {
  return (
   <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
    <Route path="/todos" element={<ProtectedRoute><TodoPage /></ProtectedRoute>} />
    <Route path="/completed" element={<ProtectedRoute><Completed /></ProtectedRoute>} />
    <Route path="*" element={<NotFound />} />
   </Routes>
  )

}
export default App;