// src/components/ItemCard.jsx
import ItemAction from "./ItemAction";

function ItemCard({ item }) {
  return (
    <article className="item-card">
      <div>
        <h3>{item.name}</h3>
        <p>Quantity: {item.quantity}</p>
        <p>Purpose: {item.purpose}</p>
      </div>

      <ItemAction id={item.id} />
    </article>
  );
}

export default ItemCard;