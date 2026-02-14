import React, { useState } from "react";
import { containerAPI } from "../api";
import { useNavigate } from "react-router-dom";
import "./Contsearch.css";

const ContainerSearch = () => {
  const [searchText, setSearchText] = useState("");
  const [containerList, setContainerList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const navigate = useNavigate();

  // Search button click
  const handleSearch = async () => {
    if (!searchText) {
      setContainerList([]);
      setShowDropdown(false);
      return;
    }

    try {
      setLoading(true);
      const res = await containerAPI.search(searchText);
      setContainerList(res);
      setShowDropdown(true);
    } catch (err) {
      console.error("Error fetching containers:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (entityno) => {
    navigate("/gate-in", {
      state: { entityno }
    });
  };

  return (
    <div className="page-wrapper">
      <div className="search-card">
        <h2>Search Container</h2>

        <div className="form-group">
          <label>Container Number</label>
          <div className="input-group">
            <input
              type="text"
              value={searchText}
              placeholder="Enter container number"
              onChange={(e) => setSearchText(e.target.value)}
            />
            <button type="button" onClick={handleSearch}>
              Search
            </button>
          </div>

          {showDropdown && (
            <ul className="search-dropdown">
              {loading && <li className="loading">Loading...</li>}

              {!loading && containerList.length === 0 && (
                <li className="no-data">No containers found</li>
              )}

              {!loading &&
                containerList.map((item, index) => (
                  <li key={index} onClick={() => handleSelect(item.ENTITYNO)}>
                    {item.ENTITYNO}
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContainerSearch;
