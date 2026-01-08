import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Login from "./components/login.jsx";
import { Routes, Route } from "react-router-dom";
import Register from "./components/register.jsx";
import ForgotPassword from "./components/forgot.jsx";
import Post from "./components/post.jsx";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* Home Page */}
      <div style={{backgroundColor:'#f0f2f5', height:'100vh', width:'100vw',top: 0,left: 0,position: 'fixed'}}>
        <div className="Navbar">
          <h2>Ziskir</h2>
        </div>
        
        <Routes>
          <Route Component={Login} path="/"></Route>
          <Route Component={Register} path="/register"></Route>
          <Route Component={ForgotPassword} path="/resetPassword"></Route>
          <Route Component={Post} path="/post"></Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
