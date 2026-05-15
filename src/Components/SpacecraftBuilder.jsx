
import ItemForm from "./ItemForm";
import InventoryDisplay from "./InventoryDisplay";

function SpacecraftBuilder() {
  return (
    <main className="app">
      <h1>Spacecraft Builder</h1>
      <ItemForm />
      <InventoryDisplay />
    </main>
  );
}

export default SpacecraftBuilder;