import { useNavigate } from "react-router-dom";
import { getRestaurants, saveRestaurants } from "../utils/localStorage";

const RestaurantCard = ({ data, isAdmin }) => {
  const navigate = useNavigate();

  const handleDelete = () => {
    if (!window.confirm("Are you sure you want to delete?")) return;
    const updated = getRestaurants().filter(r => r.restaurantID !== data.restaurantID);
    saveRestaurants(updated);
    window.location.reload();
  };

  return (
    <div>
      <img src={data.image} width="200" />
      <p>{data.restaurantName}</p>
      <p>{data.address}</p>
      <p>{data.type}</p>
      <p>{data.parkingLot ? "Parking Available" : "No Parking"}</p>

      {isAdmin && (
        <>
          <button onClick={() => navigate(`/admin/restaurants/update/${data.restaurantID}`)}>
            Update
          </button>
          <button onClick={handleDelete}>Delete</button>
        </>
      )}
    </div>
  );
};

export default RestaurantCard;
