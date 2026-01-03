import { useEffect, useState } from "react";
import RestaurantForm from "../components/RestaurantForm";
import RestaurantCard from "../components/RestaurantCard";
import SearchFilter from "../components/SearchFilter";
import { getRestaurants } from "../utils/localStorage";

const AdminDashboard = () => {
  const [data, setData] = useState([]);
  const [allData, setAllData] = useState([]);

  useEffect(() => {
    const res = getRestaurants();
    setData(res);
    setAllData(res);
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <SearchFilter allData={allData} setData={setData} />

      <RestaurantForm
        refresh={() => {
          const res = getRestaurants();
          setData(res);
          setAllData(res);
        }}
      />

      {data.length === 0 ? (
        <p>No Restaurants Found</p>
      ) : (
        data.map((item) => (
          <RestaurantCard
            key={item.restaurantID}
            data={item}
            isAdmin={true}
          />
        ))
      )}
    </div>
  );
};

export default AdminDashboard;
