import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import Login from "./authentication/Login";
import Register from "./authentication/Register";
import TodoList from "./components/TodoList";

axios.defaults.withCredentials = true;

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Auto-check login status
    const checkAuth = async () => {
      try {
        const res = await axios.get("http://localhost:3333/auth/me"); // optional endpoint
        setUser(res.data.user);
      } catch {
        setUser(null);
      }
    };
    checkAuth();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to="/todos" />} />
        <Route path="/register" element={!user ? <Register setUser={setUser} /> : <Navigate to="/todos" />} />
        <Route path="/todos" element={user ? <TodoList /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/todos" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
