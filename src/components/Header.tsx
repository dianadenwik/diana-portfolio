function Header() {
  
  function handleThemeToggle() {
    document.body.classList.toggle('dark-mode');
  }

  return (
    <header>
      <h1>Diana</h1>
      <p>HackYourFuture Student</p>
      <img
        src="https://plus.unsplash.com/premium_photo-1664301969414-d8435c2b91bb?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE2fHx8ZW58MHx8fHx8"
        width="400"
        height="400"
        alt="Young woman works on a computer"
      />
      {/* onClick викликає функцію handleThemeToggle */}
      <button
        id="theme-toggle"
        type="button"
        className="btn"
        onClick={handleThemeToggle}
      >
        🌙 Dark Mode
      </button>
    </header>
  );
}

export default Header;