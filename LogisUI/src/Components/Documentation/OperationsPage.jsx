import React, { useState } from "react";
import "./routepath.css";   // you can reuse same CSS
import { FaChevronDown } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const operationsMenu = [
  {
    title: "BOE Filing List Of BOE",
    path: "/boe-filing"
  },
  {
    title: "Reservation Area",
    path: "/reservation-area"
  },
  {
    title: "CP (Cargo) List Of CP",
    path: "/cp-cargo"
  },
  {
    title: "CP (Container) List Of CP",
    path: "/cp-container"
  },

  {
    title: "BL Section",
    children: [
      { title: "BL Entry(Cargo)", path: "/bl-entry-cargo" },
      { title: "BL Entry Hub(Cargo) List Of HUB BLs", path: "/hub-bl-list" },
      { title: "BL Entry(Cargo) Bonding List Of BONDED BOE", path: "/bonded-boe-cargo" },
      { title: "BL Entry(Container) List Of BONDED BOE", path: "/bonded-boe-container" },
    ],
  },

  {
    title: "Generate EGM",
    path: "/generate-egm"
  },
  {
    title: "Upload Inventory Wt",
    path: "/upload-inventory-wt"
  },
  {
    title: "Swap Shipping Bill Inventory",
    path: "/swap-shipping-bill"
  },

  {
    title: "Maintenance",
    children: [
      { title: "Define Container Yard", path: "/define-yard" },
      { title: "Manage Yard", path: "/manage-yard" },
      { title: "Refer Temperature", path: "/refer-temperature" },
      { title: "Swap Shipping Bill Filing", path: "/swap-shipping-bill-filing" },
    ],
  },
];

const OperationsPage = () => {
  const [openMenus, setOpenMenus] = useState({});
  const navigate = useNavigate();

  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const renderMenu = (items, parentKey = "") => {
    return (
      <ul className="submenu">
        {items.map((item, index) => {
          const currentKey = parentKey + index;
          const hasChildren = item.children;

          return (
            <li key={currentKey}>
              <div
                className="menu-item"
                onClick={() => {
                  if (item.path) {
                    navigate(item.path);
                  } else if (hasChildren) {
                    toggleMenu(currentKey);
                  }
                }}
              >
                {item.title}
                {hasChildren && (
                  <FaChevronDown
                    className={`arrow ${
                      openMenus[currentKey] ? "rotate" : ""
                    }`}
                  />
                )}
              </div>

              {hasChildren &&
                openMenus[currentKey] &&
                renderMenu(item.children, currentKey + "-")}
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <div className="sidebar">
      <h2 className="section-title">Operations Menu</h2>
      {renderMenu(operationsMenu)}
    </div>
  );
};

export default OperationsPage;
