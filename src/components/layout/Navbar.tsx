export default function Navbar() {
  return (
    <header id="navbar">
      <div id="navbar-container">
        <span id="navbar-brand">GreenFleet AI</span>
        <nav id="navbar-links">
          <a href="/">Home</a>
          <a href="/dashboard">Dashboard</a>
          <a href="/analytics">Analytics</a>
        </nav>
        <div id="navbar-actions">
          <a href="/login">
            <button>Log In</button>
          </a>
        </div>
      </div>
    </header>
  );
}
