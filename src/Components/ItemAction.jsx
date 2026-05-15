// src/components/ItemAction.jsx
import { useSpacecraft } from "../Context/SpacecraftContext";

function ItemAction({ id }) {
  const { deleteItem } = useSpacecraft();

  return (
    <button className="delete-btn" onClick={() => deleteItem(id)}>
      Delete
    </button>
  );
}

export default ItemAction;