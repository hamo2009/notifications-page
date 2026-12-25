import "../styles/Item.css";

function Item({ item, onRead }) {
  return (
    <div
      className={`item ${item.unread ? "unread" : ""}`}
      onClick={() => onRead(item.id)}
    >
      <div className="avatar">
        {item.avatar}
      </div>

      <div className="item-content">
        <div className="item-text">
          <strong>{item.name}</strong>{" "}
          {item.action}{" "}
          {item.post && <b>{item.post}</b>}

          {item.unread && <span className="dot"></span>}
        </div>

        <p className="time">{item.time}</p>

        {item.message && (
          <div className="message">
            {item.message}
          </div>
        )}
      </div>
    </div>
  );
}

export default Item;