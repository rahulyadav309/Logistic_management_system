import React, { useState } from "react";
import { containerAPI } from "../../api";
import "./Entrycnt.css";

const Entrycnt = () => {
  // Form state
  const [formData, setFormData] = useState({
    ENTITYNO: "",
    entype: "",
    sizetype: "",
    tarewght: "",
    cfsid: "",
    active: "Y", // default selected
  });

  const [message, setMessage] = useState(""); // success/error message
  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      // Map front-end field names to backend expected names
      const payload = {
        ENTITYNO: formData.ENTITYNO,
        TAREWEIGHT: formData.tarewght,
        CFSID: formData.cfsid,
        CREATEDBY: 99999, // or get dynamically
        LASTMODIFIEDBY: 99999, // or get dynamically
        ACTIVE: formData.active,
      };

      const response = await containerAPI.createEntity(payload);
      setMessage("Data inserted successfully!");
      setFormData({
        ENTITYNO: "",
        entype: "",
        sizetype: "",
        tarewght: "",
        cfsid: "",
        active: "Y",
      });
    } catch (err) {
      console.error(err);
      setMessage("Error inserting data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="heading1 min-h-screen flex items-center justify-center bg-gray-100">
      <div className="sub-head1 w-full max-w-lg">
        <h4 className="fil-det-txt text-center text-xl font-semibold mb-4">
          Fill All Details Carefully
        </h4>

        <form
          className="bg-white shadow-md rounded-lg p-6 space-y-4"
          onSubmit={handleSubmit}
        >
          <h2 className="text-2xl font-bold mb-4 text-center">
            Container Details
          </h2>

          {/* Container Number */}
          <div className="flex flex-col">
            <label htmlFor="ENTITYNO" className="mb-1 font-medium text-gray-700">
              Container Number
            </label>
            <input
              type="text"
              id="ENTITYNO"
              name="ENTITYNO"
              value={formData.ENTITYNO}
              onChange={handleChange}
              placeholder="Enter container number"
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Container Type */}
          <div className="flex flex-col">
            <label htmlFor="entype" className="mb-1 font-medium text-gray-700">
              Container Type
            </label>
            <input
              type="text"
              id="entype"
              name="entype"
              value={formData.entype}
              onChange={handleChange}
              placeholder="Enter type of container"
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Size Type */}
          <div className="flex flex-col">
            <label htmlFor="sizetype" className="mb-1 font-medium text-gray-700">
              Size
            </label>
            <input
              type="text"
              id="sizetype"
              name="sizetype"
              value={formData.sizetype}
              onChange={handleChange}
              placeholder="Enter size type of container"
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Tare Weight */}
          <div className="flex flex-col">
            <label htmlFor="tarewght" className="mb-1 font-medium text-gray-700">
              Empty Weight
            </label>
            <input
              type="text"
              id="tarewght"
              name="tarewght"
              value={formData.tarewght}
              onChange={handleChange}
              placeholder="Enter container tare weight"
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* CFS ID */}
          <div className="flex flex-col">
            <label htmlFor="cfsid" className="mb-1 font-medium text-gray-700">
              CFS
            </label>
            <input
              type="text"
              id="cfsid"
              name="cfsid"
              value={formData.cfsid}
              onChange={handleChange}
              placeholder="Enter CFS detail"
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Status */}
          <div className="flex flex-col">
            <label className="mb-2 font-medium text-gray-700">Status</label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="active"
                  value="Y"
                  checked={formData.active === "Y"}
                  onChange={handleChange}
                  className="accent-blue-600"
                />
                Active
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="active"
                  value="N"
                  checked={formData.active === "N"}
                  onChange={handleChange}
                  className="accent-red-600"
                />
                Inactive
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded text-white transition ${
              loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Submitting..." : "Submit"}
          </button>

          {/* Message */}
          {message && (
            <p
              className={`text-center mt-2 font-medium ${
                message.includes("Error") ? "text-red-500" : "text-green-500"
              }`}
            >
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Entrycnt;

