import { useParams, useNavigate } from "react-router-dom";
import { getRestaurants, saveRestaurants } from "../utils/localStorage";
import { useState } from "react";

const UpdateRestaurant = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = getRestaurants();
  const restaurant = data.find(r => r.restaurantID == id);

  const [form, setForm] = useState(restaurant);

  const handleUpdate = () => {
    const updated = data.map(r =>
      r.restaurantID == id ? form : r
    );
    saveRestaurants(updated);
    alert("Updated Successfully");
    navigate("/admin/dashboard");
  };

  return (
    <>
      <input value={form.restaurantName} onChange={e => setForm({ ...form, restaurantName: e.target.value })} />
      <button onClick={handleUpdate}>Update</button>
    </>
  );
};

export default UpdateRestaurant;
