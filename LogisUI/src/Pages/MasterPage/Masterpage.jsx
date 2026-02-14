import React, { useState } from "react";
import { customerAPI } from "../../api";
import "./customerpage.css";

const CustomerMasterForm = () => {

  const initialState = {
    CUSTOMER_CODE: "",
    CUSTOMER_NAME: "",
    PARENT_CUSTOMER_ID: "",
    NOMINATED_FLAG: "N",
    CUSTOMER_TYPE: "",
    CONTACT_NAME: "",
    ADDRESS1: "",
    ADDRESS2: "",
    CITY_ID: "",
    STATE_ID: "",
    COUNTRY_ID: "",
    EMAIL_ID: "",
    MOBILE_NO: "",
    GST_NO: "",
    PAN_NUMBER: "",
    SERVICE_TAX_NO: "",
    TDS_PERCENTAGE: "",
    CREDIT_NO_OF_DAYS: "",
    CREDIT_AMOUNT: "",
    IEC_CODE: "",
    ACTIVE_FLAG: "Y",
    CREATED_BY: 1
  };

  const [formData, setFormData] = useState(initialState);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? (checked ? "Y" : "N") : value
    });
  };

  const handleSave = async () => {
    try {
      const res = await customerAPI.create(formData);

      alert(res.message);
      setFormData(initialState);

    } catch (error) {
      alert(error.response?.data?.message || "Error saving customer");
    }
  };

  const handleReset = () => {
    setFormData(initialState);
  };

  return (
    <div className="form-container">
      <h2>Customer Master</h2>

      <div className="form-buttons">
        <button onClick={handleSave}>Save</button>
        <button onClick={handleReset}>Reset</button>
      </div>

      <fieldset>
        <legend>Basic Information</legend>
        <div className="grid-2">
          <label>Customer Code *</label>
          <input name="CUSTOMER_CODE" value={formData.CUSTOMER_CODE} onChange={handleChange} />

          <label>Customer Name *</label>
          <input name="CUSTOMER_NAME" value={formData.CUSTOMER_NAME} onChange={handleChange} />

          <label>Nominated</label>
          <select name="NOMINATED_FLAG" value={formData.NOMINATED_FLAG} onChange={handleChange}>
            <option value="Y">Y</option>
            <option value="N">N</option>
          </select>

          <label>Customer Type</label>
          <input name="CUSTOMER_TYPE" value={formData.CUSTOMER_TYPE} onChange={handleChange} />
        </div>
      </fieldset>

      <fieldset>
        <legend>Contact Details</legend>
        <div className="grid-2">
          <label>Contact Name *</label>
          <input name="CONTACT_NAME" value={formData.CONTACT_NAME} onChange={handleChange} />

          <label>Address 1 *</label>
          <input name="ADDRESS1" value={formData.ADDRESS1} onChange={handleChange} />

          <label>Address 2</label>
          <input name="ADDRESS2" value={formData.ADDRESS2} onChange={handleChange} />

          <label>City ID *</label>
          <input type="number" name="CITY_ID" value={formData.CITY_ID} onChange={handleChange} />

          <label>State ID *</label>
          <input type="number" name="STATE_ID" value={formData.STATE_ID} onChange={handleChange} />

          <label>Country ID *</label>
          <input type="number" name="COUNTRY_ID" value={formData.COUNTRY_ID} onChange={handleChange} />

          <label>Email</label>
          <input name="EMAIL_ID" value={formData.EMAIL_ID} onChange={handleChange} />

          <label>Mobile</label>
          <input name="MOBILE_NO" value={formData.MOBILE_NO} onChange={handleChange} />

          <label>GST No</label>
          <input name="GST_NO" value={formData.GST_NO} onChange={handleChange} />

          <label>PAN Number</label>
          <input name="PAN_NUMBER" value={formData.PAN_NUMBER} onChange={handleChange} />
        </div>
      </fieldset>

      <fieldset>
        <legend>Other Details</legend>
        <div className="grid-2">
          <label>Service Tax No</label>
          <input name="SERVICE_TAX_NO" value={formData.SERVICE_TAX_NO} onChange={handleChange} />

          <label>TDS %</label>
          <input type="number" name="TDS_PERCENTAGE" value={formData.TDS_PERCENTAGE} onChange={handleChange} />

          <label>Credit Days</label>
          <input type="number" name="CREDIT_NO_OF_DAYS" value={formData.CREDIT_NO_OF_DAYS} onChange={handleChange} />

          <label>Credit Amount</label>
          <input type="number" name="CREDIT_AMOUNT" value={formData.CREDIT_AMOUNT} onChange={handleChange} />

          <label>IEC Code</label>
          <input name="IEC_CODE" value={formData.IEC_CODE} onChange={handleChange} />

          <label>Active</label>
          <input
            type="checkbox"
            checked={formData.ACTIVE_FLAG === "Y"}
            onChange={(e) =>
              setFormData({
                ...formData,
                ACTIVE_FLAG: e.target.checked ? "Y" : "N"
              })
            }
          />
        </div>
      </fieldset>
    </div>
  );
};

export default CustomerMasterForm;
