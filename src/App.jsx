import React from "react";
import "./App.css";
import Calculator from "./components/Calculator";

function App() {
  return (
    <div className="app-container">
      {/* Background Gradient Blobs */}
      <div className="blob blob-purple"></div>
      <div className="blob blob-green"></div>

      {/* Main Calculator Component */}
      <Calculator />
    </div>
  );
}

export default App;
