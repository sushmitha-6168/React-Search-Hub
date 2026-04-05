import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Search from "./Search";
import User from "./user.js";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/search" element={<Search />} />
        <Route path="/user/:id" element={<User />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;