import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import Tasks from "./pagges/Tasks";
import Home from "./pagges/Home";
import "./App.css";
import About_dev from "./pagges/About_dev";
import SignIn from "./pagges/SignIn";
import SignUp from "./pagges/SignUp";

export default function App() {
  return (
      <main>
        <Routes>
          <Route path="/" element={<Home />} />s
          <Route path="/Tasks" element={<Tasks />} />
          <Route path="/About_dev" element={<About_dev />} />
          <Route path="/SignIn" element={<SignIn />} />
          <Route path="/SignUp" element={<SignUp />} />
        </Routes>
      </main>
  );
}
