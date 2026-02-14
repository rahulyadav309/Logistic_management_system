import React, { useState, useEffect } from "react";
import { packageAPI } from "../../api";
import "./package.css";

const PackageMaster = () => {

  const initialState = {
    PACKAGECODE: "",
    PACKAGENAME: "",
    PACKAGEDESC: "",
    ACTIVE: "Y"
  };

  const [formData, setFormData] = useState(initialState);
  const [packages, setPackages] = useState([]);
  const [editId, setEditId] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");

  useEffect(() => {
    fetchPackages();
  }, []);

  /* ================= FETCH ALL ================= */
  const fetchPackages = async () => {
    const res = await packageAPI.getAll();
    setPackages(res.data);
  };

  /* ================= SEARCH ================= */
  const handleSearch = async () => {
    if (!searchKeyword.trim()) return fetchPackages();

    const res = await packageAPI.search(searchKeyword);
    setPackages(res.data);
  };

  /* ================= HANDLE CHANGE ================= */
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
      await packageAPI.update(editId, formData);
      alert("Updated successfully");
    } else {
      await packageAPI.create(formData);
      alert("Saved successfully");
    }

    if (addNew) {
      setFormData(initialState);
      setEditId(null);
    } else {
      fetchPackages();
    }
  };

  const handleEdit = (pkg) => {
    setFormData(pkg);
    setEditId(pkg.PACKAGEID);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete?")) return;

    await packageAPI.delete(id);

    fetchPackages();
  };

  const handleReset = () => {
    setFormData(initialState);
    setEditId(null);
  };

  return (
    <div className="package-container">

      <h2>Package Master</h2>

      {/* 🔎 SEARCH SECTION */}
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
            fetchPackages();
          }}
        >
          Reset
        </button>
      </div>

      {/* FORM SECTION */}
      <div className="form-section">

        <input
          name="PACKAGECODE"
          placeholder="* Package Code"
          value={formData.PACKAGECODE}
          onChange={handleChange}
          disabled={editId}
        />

        <input
          name="PACKAGENAME"
          placeholder="* Package Name"
          value={formData.PACKAGENAME}
          onChange={handleChange}
        />

        <input
          name="PACKAGEDESC"
          placeholder="Package Description"
          value={formData.PACKAGEDESC}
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
      <table className="package-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Code</th>
            <th>Name</th>
            <th>Description</th>
            <th>Active</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {packages.map((pkg) => (
            <tr key={pkg.PACKAGEID}>
              <td>{pkg.PACKAGEID}</td>
              <td>{pkg.PACKAGECODE}</td>
              <td>{pkg.PACKAGENAME}</td>
              <td>{pkg.PACKAGEDESC}</td>
              <td>{pkg.ACTIVE}</td>
              <td>
                <button onClick={() => handleEdit(pkg)}>Edit</button>
                <button onClick={() => handleDelete(pkg.PACKAGEID)}>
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

export default PackageMaster;
