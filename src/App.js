// import React, {  } from "react";
// import "./App.css";
 
// import Home from "./components/Home";
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import View from "./components/View";
// import Edit from "./components/Edit";
 
// function App() {
//   return (
//     <div className="App">
//         <Router>
//             <Routes>
//               <Route exact path="/" element={<Home/>}/>
//               <Route exact path="/view/:id" element={<View/>}/>
//               <Route exact path="/edit/:id" element={<Edit/>}/> 
//             </Routes>
//         </Router>
//     </div>
//   );
// }
 
// export default App;

import React, { useState, useEffect } from "react";
import "./styles.css";

export default function App() {
  const [theme, setTheme] = useState(() => {
    // Load saved theme from localStorage or default to light
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    // Apply theme to the <html> element
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="App">
      <h1>React Dark & Light Theme</h1>
      <p>This is a {theme} mode theme!</p>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
}
