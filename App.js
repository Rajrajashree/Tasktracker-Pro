import { Routes, Route, Navigate } from "react-router-dom";
import LandingPage from './components/LandingPage';
import Register from "./components/Register";
import Login from "./components/Login";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import PrivateRoute from "./components/PrivateRoute";
import './App.css';
import TaskPage from './components/TaskPage'; // Add import
import ViewTask from './components/ViewTask'; // 👈 import

function App() {
  return (
    
      <Routes basename="/tasktrackerpro">
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* ✅ Protected routes */}
        <Route path="/tasks" element={<PrivateRoute><TaskList /></PrivateRoute>} />
        <Route path="/create" element={<PrivateRoute><TaskForm /></PrivateRoute>} />
        <Route path="/edit/:id" element={<PrivateRoute><TaskForm /></PrivateRoute>} />

        {/* ✅ Default fallback */}
        <Route path="*" element={<Navigate to="/" />} />
        

      <Route path="/taskpage" element={<TaskPage />} />
      <Route path="/view/:id" element={<PrivateRoute><ViewTask /></PrivateRoute>} />

      </Routes>
    
  );
}

export default App;
