import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DataProvider } from "./DataContext";
import Navbar from "./components/Navbar";
import Cars from "./components/Cars";
import Companies from "./components/Companies";

function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/cars" element={<Cars />} />
            <Route path="/" element={<Cars />} />
            <Route path="/companies" element={<Companies />} />
          </Routes>
        </div>
      </BrowserRouter>
    </DataProvider>
  );
}

export default App;
