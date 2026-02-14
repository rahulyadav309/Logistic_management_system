import { Link } from "react-router-dom";
import "./module.css";

const MasterPage = () => {
  return (
    <div className="module-container">
      <h2>Master Module</h2>

      <div className="card-grid">
        <Link to="/customermaster" className="module-card">
          Customer Master
        </Link>

        <Link to="/packagemaster" className="module-card">
          Package Master
        </Link>

        <Link to="/commoditymaster" className="module-card">
          Commodity Master
        </Link>

        <Link to="/bankmaster" className="module-card">
          Bank Master
        </Link>
      </div>
    </div>
  );
};

export default MasterPage;
