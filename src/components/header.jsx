import "../styles/Header.css";

function Header({ count, onMarkAll }) {
  return (
    <div className="header">
      <div className="header-title">
        <h1>Notifications</h1>
        <span>{count}</span>
      </div>

      <button onClick={onMarkAll}>
        Mark all as read
      </button>
    </div>
  );
}

export default Header;