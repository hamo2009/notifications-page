

import Header from "./header.jsx";
import List from "./List.jsx";
import "../styles/Card.css";

function Card({ data, count, onMarkAll, onRead }) {
  return (
    <div className="card">
      <Header
        count={count}
        onMarkAll={onMarkAll}
      />

      <List
        data={data}
        onRead={onRead}
      />
    </div>
  );
}

export default Card;