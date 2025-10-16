import { useState } from "react";
import Home from "./home/Home.jsx";
import { Routes, Route } from "react-router-dom";
import Courses from "./courses/Courses.jsx";
import Signup from "./components/Signup.jsx";
import Login from "./components/Login.jsx";


function App() {
  return (
    <>
      <div className="dark:bg-gray-900 dark:text-white">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/courses" element={<Courses/>} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/login" element={<Login/>} />
        </Routes>
      </div>
    </>
  );
}

export default App;

