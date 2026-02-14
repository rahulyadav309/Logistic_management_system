import { Link } from "react-router-dom";
import "./module.css";

const OperationsPage = () => {
  return (
    <div className="module-container">
      <h2>Operations Module</h2>

      <div className="card-grid">
        <Link to="/cont_entry" className="module-card">
          Container Entry
        </Link>

        <Link to="/gate-in" className="module-card">
          Gate In
        </Link>

        <Link to="/container-search" className="module-card">
          Container Search
        </Link>
      </div>
    </div>
  );
};

export default OperationsPage;
