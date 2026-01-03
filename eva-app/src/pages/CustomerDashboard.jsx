import { useEffect, useState } from "react";
import RestaurantCard from "../components/RestaurantCard";
import SearchFilter from "../components/SearchFilter";
import { getRestaurants } from "../utils/localStorage";

const CustomerDashboard = () => {
  const [data, setData] = useState([]);
  const [allData, setAllData] = useState([]);

  useEffect(() => {
    const res = getRestaurants();
    setData(res);
    setAllData(res);
  }, []);

  return (
    <div>
      <h2>Customer Dashboard</h2>

      {/* Search + Filters */}
      <SearchFilter allData={allData} setData={setData} />

      {/* Restaurant List (Read Only) */}
      {data.length === 0 ? (
        <p>No Restaurants Found</p>
      ) : (
        data.map((item) => (
          <RestaurantCard
            key={item.restaurantID}
            data={item}
            isAdmin={false}
          />
        ))
      )}
    </div>
  );
};

export default CustomerDashboard;
