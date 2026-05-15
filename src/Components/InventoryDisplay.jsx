// src/components/InventoryDisplay.jsx
import { useSpacecraft } from "../Context/SpacecraftContext";
import ItemCard from "./ItemCard";

function InventoryDisplay() {
  const { inventory } = useSpacecraft();

  return (
    <section className="inventory-section">
      <h2>Inventory</h2>

      {inventory.length === 0 ? (
        <p>No items in inventory yet.</p>
      ) : (
        inventory.map(item => (
          <ItemCard key={item.id} item={item} />
        ))
      )}
    </section>
  );
}

export default InventoryDisplay;