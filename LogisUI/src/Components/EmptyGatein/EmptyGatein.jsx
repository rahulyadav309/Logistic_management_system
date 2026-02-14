import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { gateInAPI } from "../../api";
import "./EmptyGatein.css";

const GateIn = () => {
  const location = useLocation();

  const [formData, setFormData] = useState({
    entityno: "",
    truck_no: "",
    driver_name: "",
    driver_license_no: "",
    gate_in_date: "",
    vehicle_type: "",
    inspection_type: "",
    transporter_name: "",
    token_no: "",
    line_agent: "",
    freight_forwarder: "",
    iso_code: "",
    size_type: "",
    line_seal: "",
    tare_wt: "",
    remarks: "",
    condition_status: "",
    payload: "",
    from_location: "",
    CREATEDBY: 99999,
    LASTMODIFIEDBY: 99999
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (location.state?.entityno) {
      setFormData((prev) => ({
        ...prev,
        entityno: location.state.entityno
      }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await gateInAPI.create(formData);
      setMessage("Gate In Entry Successfully Completed ✔");

      setFormData({
        entityno: "",
        truck_no: "",
        driver_name: "",
        driver_license_no: "",
        gate_in_date: "",
        vehicle_type: "",
        inspection_type: "",
        transporter_name: "",
        token_no: "",
        line_agent: "",
        freight_forwarder: "",
        iso_code: "",
        size_type: "",
        line_seal: "",
        tare_wt: "",
        remarks: "",
        condition_status: "",
        payload: "",
        from_location: "",
        CREATEDBY: 99999,
        LASTMODIFIEDBY: 99999
      });
    } catch (err) {
      setMessage("Error inserting Gate In data ❌");
    } finally {
      setLoading(false);
    }
  };

return (
  <div className="gatein-wrapper">

    {/* Decorative Corner Shapes */}
    <div className="corner-shape shape1"></div>
    <div className="corner-shape shape2"></div>

    <div className="gatein-card">

      {/* Header */}
      <div className="gatein-header">
        <h1>Gate In Entry</h1>
        <p>Container Yard Entry Management System</p>
      </div>

      <form onSubmit={handleSubmit}>

        {/* ===== Container Information ===== */}
        <div className="form-section">
          <h3>Container Information</h3>
          <div className="form-grid">
            <input
              type="text"
              name="entityno"
              placeholder="Container Number"
              value={formData.entityno}
              onChange={handleChange}
              className="form-input"
              required
            />

            <input
              type="datetime-local"
              name="gate_in_date"
              value={formData.gate_in_date}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
        </div>

        {/* ===== Truck & Driver Details ===== */}
        <div className="form-section">
          <h3>Truck & Driver Details</h3>
          <div className="form-grid">
            <input
              type="text"
              name="truck_no"
              placeholder="Truck Number"
              value={formData.truck_no}
              onChange={handleChange}
              className="form-input"
              required
            />

            <input
              type="text"
              name="driver_name"
              placeholder="Driver Name"
              value={formData.driver_name}
              onChange={handleChange}
              className="form-input"
              required
            />

            <input
              type="text"
              name="driver_license_no"
              placeholder="Driver License Number"
              value={formData.driver_license_no}
              onChange={handleChange}
              className="form-input"
            />

            <input
              type="text"
              name="transporter_name"
              placeholder="Transporter Name"
              value={formData.transporter_name}
              onChange={handleChange}
              className="form-input"
            />

            <input
              type="text"
              name="vehicle_type"
              placeholder="Vehicle Type"
              value={formData.vehicle_type}
              onChange={handleChange}
              className="form-input"
            />

            <input
              type="text"
              name="inspection_type"
              placeholder="Inspection Type"
              value={formData.inspection_type}
              onChange={handleChange}
              className="form-input"
            />

            <input
              type="text"
              name="token_no"
              placeholder="Token Number"
              value={formData.token_no}
              onChange={handleChange}
              className="form-input"
            />
          </div>
        </div>

        {/* ===== Inventory Details ===== */}
        <div className="form-section">
          <h3>Inventory Details</h3>
          <div className="form-grid">
            <input
              type="text"
              name="line_agent"
              placeholder="Line Agent"
              value={formData.line_agent}
              onChange={handleChange}
              className="form-input"
            />

            <input
              type="text"
              name="freight_forwarder"
              placeholder="Freight Forwarder"
              value={formData.freight_forwarder}
              onChange={handleChange}
              className="form-input"
            />

            <input
              type="number"
              name="iso_code"
              placeholder="ISO Code"
              value={formData.iso_code}
              onChange={handleChange}
              className="form-input"
            />

            <input
              type="number"
              name="size_type"
              placeholder="Size Type"
              value={formData.size_type}
              onChange={handleChange}
              className="form-input"
            />

            <input
              type="text"
              name="line_seal"
              placeholder="Line Seal"
              value={formData.line_seal}
              onChange={handleChange}
              className="form-input"
            />

            <input
              type="number"
              name="tare_wt"
              placeholder="Tare Weight"
              value={formData.tare_wt}
              onChange={handleChange}
              className="form-input"
            />

            <input
              type="number"
              name="payload"
              placeholder="Payload"
              value={formData.payload}
              onChange={handleChange}
              className="form-input"
            />

            <input
              type="text"
              name="from_location"
              placeholder="From Location"
              value={formData.from_location}
              onChange={handleChange}
              className="form-input"
            />

            <input
              type="text"
              name="condition_status"
              placeholder="Condition Status"
              value={formData.condition_status}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <textarea
            name="remarks"
            placeholder="Remarks"
            value={formData.remarks}
            onChange={handleChange}
            className="form-textarea"
          />
        </div>

        {/* ===== Submit Button ===== */}
        <div style={{ marginTop: "25px", textAlign: "center" }}>
          <button
            type="submit"
            disabled={loading}
            className="submit-btn"
          >
            {loading ? "Submitting..." : "Submit Gate In"}
          </button>
        </div>

        {/* ===== Message ===== */}
        {message && (
          <div className={`form-message ${message.includes("Error") ? "error" : "success"}`}>
            {message}
          </div>
        )}

      </form>
    </div>
  </div>
);





};

export default GateIn;
