import { Link, Outlet, useLocation } from "react-router-dom";
import "./layout.css";

const Layout = () => {
  const location = useLocation();

  return (
    <div className="app-layout">
      
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">CFS ERP</h2>

        <nav>
          <Link to="/option" className={location.pathname === "/option" ? "active" : ""}>
            Operations
          </Link>

          <Link to="/operations" className={location.pathname.startsWith("/operations") ? "active" : ""}>
            Documentation
          </Link>

          <Link to="/master" className={location.pathname.startsWith("/master") ? "active" : ""}>
            Master
          </Link>
        </nav>
      </div>

      {/* Main Area */}
      <div className="main-content">
        <div className="topbar">
          <h3>Container Data Management System</h3>
        </div>

        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
