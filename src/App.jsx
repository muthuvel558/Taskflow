import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddTask from './pages/AddTask';
import Settings from './pages/Settings';

function App() {

  return (

    <Routes>

      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/add-task" element={<AddTask />} />

      <Route path="/settings" element={<Settings />} />

      <Route path="*" element={<Navigate to="/login" />} />

    </Routes>

  );

}

export default App;