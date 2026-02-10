import React, { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import NavBar from "./components/NavBar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Menu } from "./components/Menu";
import { Marquee } from "./components/Marquee";

import { Images } from "./components/Images";
import { Article } from "./components/Article";
import { Impact } from "./components/Impact";
import { Apart } from "./components/Apart";

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [showLogin, setShowLogin] = useState(false);

  const handleLogin = (token) => {
    localStorage.setItem("token", token);
    setToken(token);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setShowLogin(false);
  };

  // If logged in → Admin Dashboard
  if (token) {
    return <Dashboard token={token} onLogout={handleLogout} />;
  }

  // Show Login page
  if (showLogin) {
    return <Login onLogin={handleLogin} />;
  }

  // Public Landing Page
  return (
<div className="w-full relative">
  {/* Top Right Button */}
  <div className="absolute top-5 right-5 z-50">
    <button
      onClick={() => setShowLogin(true)}
      className="px-6 py-2 text-sm bg-indigo-600 text-white rounded-lg font-semibold shadow-md hover:bg-indigo-700 transition"
    >
      Admin Login
    </button>
  </div>

  <NavBar />
  <Hero />
  <About />
  <Menu />
  <Marquee />
  <Images />
  <Article />
  <Impact />
  <Apart />

</div>

  );
};

export default App;





