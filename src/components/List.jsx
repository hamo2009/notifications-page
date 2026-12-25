import Item from "./Item";
import "../styles/List.css";

function List({ data, onRead }) {
  return (
    <div className="list">
      {data.map((item) => (
        <Item
          key={item.id}
          item={item}
          onRead={onRead}
        />
      ))}
    </div>
  );
}

export default List;