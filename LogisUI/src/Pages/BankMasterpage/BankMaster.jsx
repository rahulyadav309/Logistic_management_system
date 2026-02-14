import React, { useState, useEffect } from "react";
import { bankAPI } from "../../api";
import "./bank.css";

const BankMaster = () => {

  const initialState = {
    BANKCODE: "",
    BANKNAME: "",
    CFSID: "",
    CREATEDBY: 1
  };

  const [formData, setFormData] = useState(initialState);
  const [banks, setBanks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");

  useEffect(() => {
    fetchBanks();
  }, []);

  /* ================= FETCH ALL ================= */
  const fetchBanks = async () => {
    const res = await bankAPI.getAll();
    setBanks(res.data || res);
  };

  /* ================= SEARCH ================= */
  const handleSearch = async () => {
    if (!searchKeyword.trim()) {
      fetchBanks();
      return;
    }

    const res = await bankAPI.search(searchKeyword);

    setBanks(res.data);
  };

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  /* ================= SAVE / UPDATE ================= */
  const handleSave = async () => {
    try {
      if (editId) {
        await bankAPI.update(editId, {
          ...formData,
          LASTMODIFIEDBY: 1
        });
        alert("Bank updated successfully");
      } else {
        await bankAPI.create(formData);
        alert("Bank created successfully");
      }

      setFormData(initialState);
      setEditId(null);
      fetchBanks();

    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  /* ================= EDIT ================= */
  const handleEdit = (bank) => {
    setFormData({
      BANKCODE: bank.BANKCODE,
      BANKNAME: bank.BANKNAME,
      CFSID: bank.CFSID,
      CREATEDBY: 1
    });
    setEditId(bank.BANKID);
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    await bankAPI.delete(id);
    fetchBanks();
  };

  return (
    <div className="bank-container">
      <h2>Bank Master</h2>

      {/* 🔎 SEARCH SECTION */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search by Code or Name"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={() => {
          setSearchKeyword("");
          fetchBanks();
        }}>
          Reset
        </button>
      </div>

      {/* FORM */}
      <div className="form-section">
        <input
          name="BANKCODE"
          placeholder="Bank Code"
          value={formData.BANKCODE}
          onChange={handleChange}
          disabled={editId}
        />

        <input
          name="BANKNAME"
          placeholder="Bank Name"
          value={formData.BANKNAME}
          onChange={handleChange}
        />

        <input
          name="CFSID"
          placeholder="CFS ID"
          type="number"
          value={formData.CFSID}
          onChange={handleChange}
        />

        <button onClick={handleSave}>
          {editId ? "Update" : "Save"}
        </button>
      </div>

      {/* TABLE */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Code</th>
            <th>Name</th>
            <th>CFS</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {banks.map((bank) => (
            <tr key={bank.BANKID}>
              <td>{bank.BANKID}</td>
              <td>{bank.BANKCODE}</td>
              <td>{bank.BANKNAME}</td>
              <td>{bank.CFSID}</td>
              <td>
                <button onClick={() => handleEdit(bank)}>Edit</button>
                <button onClick={() => handleDelete(bank.BANKID)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BankMaster;
