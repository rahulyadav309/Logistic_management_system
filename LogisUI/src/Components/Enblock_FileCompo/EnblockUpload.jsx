import { useState, useEffect } from "react";
import { enblockAPI } from "../../api";
import "./EnblockUpload.css";

const EnblockUpload = () => {
  const [file, setFile] = useState(null);
  const [existingCount, setExistingCount] = useState(0);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  // ===============================
  // Load Data On Page Load
  // ===============================

  useEffect(() => {
    fetchExistingCount();
    fetchUploadedData();
  }, []);

  // ===============================
  // Fetch Existing Count
  // ===============================

  const fetchExistingCount = async () => {
    try {
      const res = await enblockAPI.checkExisting();
      setExistingCount(res.count || 0);
    } catch (err) {
      // Error already handled in API, just set default
      setExistingCount(0);
    }
  };

  // ===============================
  // Fetch Uploaded Data
  // ===============================

  const fetchUploadedData = async () => {
    try {
      const res = await enblockAPI.getData();
      setData(res || []);
    } catch (err) {
      // Error already handled in API, just set empty array
      setData([]);
    }
  };

  // ===============================
  // Handle Upload
  // ===============================

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file");
      return;
    }

    if (existingCount > 0) {
      const confirmUpload = window.confirm(
        `${existingCount} records already exist. Continue upload?`
      );
      if (!confirmUpload) return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await enblockAPI.upload(file);

      console.log("Upload Success:", response);

      setMessage("Upload Completed Successfully ✅");
      setFile(null);

      // Refresh Data
      await fetchExistingCount();
      await fetchUploadedData();

    } catch (err) {
      console.error("Upload Error:", err.response?.data || err.message);
      setMessage("Upload Failed ❌");
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // UI
  // ===============================

  return (
    <div className="enblock-container">
      <h2 className="page-title">Enblock Container Upload</h2>

      <div className="upload-card">

        <div className="info-box">
          <span>Existing Records:</span>
          <strong>{existingCount}</strong>
        </div>

        <div className="file-section">
          <input
            type="file"
            accept=".csv,.xlsx"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button
            className="upload-btn"
            onClick={handleUpload}
            disabled={loading}
          >
            {loading ? "Uploading..." : "Upload File"}
          </button>
        </div>

        {message && <div className="message">{message}</div>}
      </div>

      {/* ===============================
          Uploaded Data Table
      =============================== */}

      <div className="data-card">
        <h3>Uploaded Container Data</h3>

        <table>
          <thead>
            <tr>
              <th>Container</th>
              <th>ISO Code</th>
              <th>Status</th>
              <th>File Name</th>
              <th>Upload Time</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((row, index) => (
                <tr key={index}>
                  <td>{row.containerno}</td>
                  <td>{row.isocode}</td>
                  <td>{row.status}</td>
                  <td>{row.filename}</td>
                  <td>
                    {row.uploadtime
                      ? new Date(row.uploadtime).toLocaleString()
                      : "-"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No Data Available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EnblockUpload;
