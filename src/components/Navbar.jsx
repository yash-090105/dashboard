function Navbar() {
  return (
    <div className="navbar">
      <div>
        <h1>Dashboard</h1>
        <p>Welcome back, HR Manager</p>
      </div>

      <div className="nav-right">
        <input
          type="text"
          placeholder="Search..."
          className="search"
        />

        <div className="profile">
          <div className="avatar">Y</div>

          <div>
            <h4>Yash</h4>
            <span>HR Admin</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;