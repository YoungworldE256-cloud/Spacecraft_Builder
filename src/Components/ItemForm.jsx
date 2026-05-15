// src/components/ItemForm.jsx
import { useState } from "react";
import { useSpacecraft } from "../Context/SpacecraftContext";

const INITIAL_FORM = {
  name: "",
  quantity: "",
  purpose: "",
  agree: false
};

function ItemForm() {
  const { addItem } = useSpacecraft();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData(currData => ({
      ...currData,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = true;
    }

    if (!formData.quantity || Number(formData.quantity) <= 0) {
      newErrors.quantity = true;
    }

    if (!formData.purpose.trim()) {
      newErrors.purpose = true;
    }

    if (!formData.agree) {
      newErrors.agree = true;
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    addItem({
      name: formData.name,
      quantity: Number(formData.quantity),
      purpose: formData.purpose
    });

    setFormData(INITIAL_FORM);
    setErrors({});
  }

  return (
    <section className="form-section">
      <h2>Add an Item to the Inventory</h2>

      <form onSubmit={handleSubmit}>
        <input
          className={errors.name ? "error" : ""}
          name="name"
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          className={errors.quantity ? "error" : ""}
          name="quantity"
          type="number"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
        />

        <textarea
          className={errors.purpose ? "error" : ""}
          name="purpose"
          placeholder="Purpose"
          value={formData.purpose}
          onChange={handleChange}
        />

        <label className={errors.agree ? "checkbox error-label" : "checkbox"}>
          <input
            name="agree"
            type="checkbox"
            checked={formData.agree}
            onChange={handleChange}
          />
          Agree to Terms
        </label>

        <button type="submit">Add</button>
      </form>
    </section>
  );
}

export default ItemForm;