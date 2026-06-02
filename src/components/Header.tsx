import profileImage from "../assets/profile.jpg";
import { useState } from "react";

function Header() {
  const [isDark, setIsDark] = useState(false);

  function handleThemeToggle() {
    setIsDark(!isDark);
    document.body.classList.toggle("dark-mode");
  }
  return (
    <header>
      <h1>Diana</h1>
      <p>HackYourFuture Student</p>
      <img src={profileImage} alt="Young woman works on a computer" />

      <button id="theme-toggle" className="btn" onClick={handleThemeToggle}>
        {isDark ? "Light mode" : "Dark mode"}
      </button>
    </header>
  );
}

export default Header;
