import { useState } from "react";

const SearchFilter = ({ allData, setData }) => {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [parking, setParking] = useState("");

  const applyFilters = (searchValue, typeValue, parkingValue) => {
    let filtered = [...allData];

    // Search by restaurant name
    if (searchValue) {
      filtered = filtered.filter((item) =>
        item.restaurantName
          .toLowerCase()
          .includes(searchValue.toLowerCase())
      );
    }

    // Filter by type
    if (typeValue) {
      filtered = filtered.filter((item) => item.type === typeValue);
    }

    // Filter by parking
    if (parkingValue !== "") {
      filtered = filtered.filter(
        (item) => String(item.parkingLot) === parkingValue
      );
    }

    setData(filtered);
  };

  return (
    <div style={styles.container}>
      {/* Search */}
      <input
        type="text"
        placeholder="Search Restaurant"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          applyFilters(e.target.value, type, parking);
        }}
      />

      {/* Type Filter */}
      <select
        value={type}
        onChange={(e) => {
          setType(e.target.value);
          applyFilters(search, e.target.value, parking);
        }}
      >
        <option value="">All Types</option>
        <option value="Rajasthani">Rajasthani</option>
        <option value="Gujarati">Gujarati</option>
        <option value="Chinese">Chinese</option>
        <option value="Thai">Thai</option>
        <option value="North Indian">North Indian</option>
        <option value="South Indian">South Indian</option>
      </select>

      {/* Parking Filter */}
      <select
        value={parking}
        onChange={(e) => {
          setParking(e.target.value);
          applyFilters(search, type, e.target.value);
        }}
      >
        <option value="">All Parking</option>
        <option value="true">Parking Available</option>
        <option value="false">No Parking</option>
      </select>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    gap: "10px",
    margin: "20px",
  },
};

export default SearchFilter;
