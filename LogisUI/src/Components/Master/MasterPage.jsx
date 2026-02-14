import React, { useState } from "react";
import "./masterpage.css"; // reuse same CSS
import { FaChevronDown } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const masterMenu = [
  { title: "Vehicle Type Master List Of Vehicle Type", path: "/vehicle-type" },
  { title: "Customer Master List Of Customer", path: "/customer-master" },
  { title: "Customer Contact", path: "/customer-contact" },

  {
    title: "Entities",
    children: [
      { title: "Entities", path: "/entities" },
      { title: "Package List Of Package", path: "/package-list" },
      { title: "REPORTING GROUP CHARGES List Of GroupList", path: "/group-charges" },
      { title: "Size Type List Of Size Type", path: "/size-type" },
      { title: "Bank List Of BanksBranches", path: "/bank-list" },
      { title: "Country List Page Country", path: "/country-list" },
      { title: "Vendor List Of Vendor", path: "/vendor-list" },
      { title: "Location List Of Location", path: "/location-list" },
      { title: "Service List Of Service", path: "/service-list" },
      { title: "Commodity Category List Of Commodity Categor", path: "/commodity-category" },
      { title: "Commodity List Of Commodity", path: "/commodity-list" },
      { title: "Distance Route List Of Cfs Distance Rout", path: "/distance-route" },
      { title: "Trailer Master List Of Self Trailer", path: "/trailer-master" },
      { title: "Transporter List Of Transporter", path: "/transporter-list" },
      { title: "Vessel Master List Of Vessel Master", path: "/vessel-master" },
      { title: "Vessel Port Train Detail", path: "/vessel-port-train" },
    ],
  },
];

const MasterPage = () => {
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
      <h2 className="section-title">Master Menu</h2>
      {renderMenu(masterMenu)}
    </div>
  );
};

export default MasterPage;
