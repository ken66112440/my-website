
import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { isLoggedIn, logoutUser } from "./utils/storage";
import Login from "./Login";
import Signup from "./Signup";
import Lobby from "./Lobby";
import Movie from "./Movie";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(() => isLoggedIn());

  useEffect(() => {
    if (!loggedIn) {
      logoutUser();
    }
  }, [loggedIn]);


  return (
    <Routes>
      <Route
        path="/login"
        element={
          !loggedIn ? <Login onLogin={() => setLoggedIn(true)} /> : <Navigate to="/lobby" replace />
        }
      />
      <Route
        path="/signup"
        element={
          !loggedIn ? <Signup onSignup={() => setLoggedIn(true)} /> : <Navigate to="/lobby" replace />
        }
      />
      <Route
        path="/lobby"
        element={loggedIn ? <Lobby onLogout={() => setLoggedIn(false)} /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/movie/:id"
        element={loggedIn ? <Movie onLogout={() => setLoggedIn(false)} /> : <Navigate to="/login" replace />}
      />
      <Route path="*" element={<Navigate to={loggedIn ? "/lobby" : "/login"} replace />} />
    </Routes>
  );
}