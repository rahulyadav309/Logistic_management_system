import React, { useState, useEffect } from "react";
import { commodityAPI } from "../../api";
import "./commodity.css";

const CommodityMaster = () => {

  const initialState = {
    COMMODITYCODE: "",
    COMMODITYNAME: "",
    COMMODITYCATEGORY: "",
    ACTIVE: "Y"
  };

  const [formData, setFormData] = useState(initialState);
  const [commodities, setCommodities] = useState([]);
  const [editId, setEditId] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  /* ================= FETCH ALL ================= */
  const fetchData = async () => {
    const res = await commodityAPI.getAll();
    setCommodities(res.data);
  };

  /* ================= SEARCH ================= */
  const handleSearch = async () => {
    if (!searchKeyword.trim()) return fetchData();

    const res = await commodityAPI.search(searchKeyword);
    setCommodities(res.data);
  };

  /* ================= CHANGE ================= */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? (checked ? "Y" : "N") : value
    });
  };

  /* ================= SAVE ================= */
  const handleSave = async (addNew = false) => {
    if (editId) {
      await commodityAPI.update(editId, formData);
      alert("Updated successfully");
    } else {
      await commodityAPI.create(formData);
      alert("Saved successfully");
    }

    if (addNew) {
      setFormData(initialState);
      setEditId(null);
    } else {
      fetchData();
    }
  };

  const handleEdit = (item) => {
    setFormData(item);
    setEditId(item.COMMODITYID);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete?")) return;

    await commodityAPI.delete(id);

    fetchData();
  };

  const handleReset = () => {
    setFormData(initialState);
    setEditId(null);
  };

  return (
    <div className="commodity-container">

      <h2>Commodity Master</h2>

      {/* 🔎 SEARCH SECTION (Like Bank Page) */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search Code or Name"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
        <button className="search-btn" onClick={handleSearch}>
          Search
        </button>
        <button
          className="reset-btn"
          onClick={() => {
            setSearchKeyword("");
            fetchData();
          }}
        >
          Reset
        </button>
      </div>

      {/* FORM SECTION */}
      <div className="form-section">

        <input
          name="COMMODITYCODE"
          placeholder="* Commodity Code"
          value={formData.COMMODITYCODE}
          onChange={handleChange}
          disabled={editId}
        />

        <input
          name="COMMODITYNAME"
          placeholder="* Commodity Name"
          value={formData.COMMODITYNAME}
          onChange={handleChange}
        />

        <input
          name="COMMODITYCATEGORY"
          placeholder="Commodity Category"
          value={formData.COMMODITYCATEGORY}
          onChange={handleChange}
        />

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="ACTIVE"
            checked={formData.ACTIVE === "Y"}
            onChange={handleChange}
          />
          Active
        </label>

        <div className="button-group">
          <button onClick={() => handleSave(false)} className="save-btn">
            Save
          </button>
          <button onClick={() => handleSave(true)} className="save-add-btn">
            Save & Add
          </button>
          <button onClick={handleReset} className="reset-btn">
            Reset
          </button>
        </div>
      </div>

      {/* TABLE SECTION */}
      <table className="commodity-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Code</th>
            <th>Name</th>
            <th>Category</th>
            <th>Active</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {commodities.map((item) => (
            <tr key={item.COMMODITYID}>
              <td>{item.COMMODITYID}</td>
              <td>{item.COMMODITYCODE}</td>
              <td>{item.COMMODITYNAME}</td>
              <td>{item.COMMODITYCATEGORY}</td>
              <td>{item.ACTIVE}</td>
              <td>
                <button onClick={() => handleEdit(item)}>Edit</button>
                <button onClick={() => handleDelete(item.COMMODITYID)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default CommodityMaster;
