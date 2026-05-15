
import { createContext, useContext, useState } from "react";

const SpacecraftContext = createContext();

const starterInventory = [
  {
    id: crypto.randomUUID(),
    name: "Oxygen Tank",
    quantity: 3,
    purpose: "Equipment"
  },
  {
    id: crypto.randomUUID(),
    name: "First Aid Kit",
    quantity: 4,
    purpose: "Medical"
  }
];

export function SpacecraftProvider({ children }) {
  const [inventory, setInventory] = useState(starterInventory);

  function addItem(newItem) {
    setInventory(currInventory => [
      ...currInventory,
      {
        id: crypto.randomUUID(),
        ...newItem
      }
    ]);
  }

  function deleteItem(id) {
    setInventory(currInventory =>
      currInventory.filter(item => item.id !== id)
    );
  }

  return (
    <SpacecraftContext.Provider value={{ inventory, addItem, deleteItem }}>
      {children}
    </SpacecraftContext.Provider>
  );
}

export function useSpacecraft() {
  return useContext(SpacecraftContext);
}