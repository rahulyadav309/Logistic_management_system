import React, { useState } from "react";
import "./routepath.css";
import { FaChevronDown } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const menuData = [
  {
    title: "All Operations",
    children: [
      { title: "Auctions" },

      {
        title: "Import",
        children: [
          { title: "Import Container Receiving" },
          { title: "Item Filing List Of IGM/ItemNo" },

          {
            title: "Movement",
            children: [
              { title: "EDI Upload" },
              { title: "EIR Upload" },
              { title: "En-bloc Upload" },
              { title: "Credit Note Upload" },
              { title: "Outstanding Upload" },
              { title: "Inventory Update" },
              { title: "Set Refer Temp" },
              { title: "MSDS Upload" },
            ],
          },

          {
            title: "DPD",
            children: [
              { title: "DPD BOE Filing List Of DPD BOE" },
              { title: "Direct Port Delivery Factory JO" },
              { title: "DPD FCL - Loaded Tally - Dock" },
              { title: "Direct Port Delivery Dock JO" },
              { title: "DPD Conversion" },
              { title: "Gate Pass - Dock Truck Wise" },
              { title: "COOC Update" },
              { title: "Reseal" },
            ],
          },

          {
            title: "FCL",
            children: [
              { title: "Seal Cut & Examination JO" },
              { title: "Seal Cut & Examination Tally" },
              { title: "RMS Seal Verification JO & Tally" },
              { title: "Factory Delivery JO" },
              { title: "Arrival Permit - Loaded" },
              { title: "Factory PO Endorsement" },
              { title: "Dock Delivery JO" },
              { title: "Dock Delivery Tally" },
            ],
          },

          {
            title: "LCL",
            children: [
              { title: "LCL Destuff JO" },
              { title: "LCL Destuff Tally" },
              { title: "Loose Cargo Delivery JO" },
              { title: "Loose Cargo Delivery Tally" },
              { title: "Destuff Tally Data Update" },
              { title: "Document Entity update" },
              { title: "Inventory Amendment After Billing" },
            ],
          },

          {
            title: "Bonding",
            children: [
              { title: "Bonding JO" },
              { title: "Bonding Tally" },
              { title: "Debonding Custom Examination JO" },
              { title: "EX-BOE Filing List Of EX-BOE" },
              { title: "Debonding Custom Examination Tally" },
              { title: "Delivery JO - Bonded Cargo" },
              { title: "Debonding Tally" },
              { title: "Bonding Permission Update" },
              { title: "Arrival Permit Cum Bonded Cargo JO" },
              { title: "Bonding Space Certificate" },
              { title: "Arrival Permit Bonded Cargo JO" },
              { title: "Trailer GateIn For BondCargo" },
              { title: "Bonded Cargo Tally" },
            ],
          },
        ],
      },

      {
        title: "Gate Operations",
        children: [
          {
            title: "Gate-in",
            children: [
              { title: "Empty Trailer/Truck(Hub)" },
              { title: "Import Trailer Loaded Bonding" },
              { title: "Import Trailer Loaded (Vessel)" },
              { title: "Import Trailer Loaded (Road)" },

              // ✅ This item will navigate
              { title: "DPD Container Gate-in" },

              { title: "Import Direct Gate-in" },
              { title: "Empty Trailer/Truck" },
              { title: "Export Truck (Carting)" },
              { title: "Export Container Gate In(Factory)" },
              { title: "Export Terminal Return" },
              { title: "Empty Permit Cum Gate-in" },
              { title: "Empty Trailer/Truck (without JO)" },
              { title: "Return from Scan Area" },
            ],
          },

          {
            title: "Gate-out",
            children: [
              { title: "Trailer/Truck Gate-out" },
              { title: "Export Container Gate-out" },
              { title: "Import Trailer Loaded (Factory)" },
              { title: "Import Trailer Loaded (SMTP)" },
              { title: "DPD-Import Trailer Loaded (Factory)" },
              { title: "Empty Trailers Gate-out" },
              { title: "Transfer to Scan Area" },
            ],
          },
        ],
      },

      {
        title: "Export",
        children: [
          { title: "Buffer Forwarding Note" },
          { title: "Direct Container Gate In" },
          { title: "Forwarding Note" },
          { title: "LEO - Update" },
        ],
      },

      { title: "SMTP Movement" },
      { title: "SSR without Document" },
      { title: "Reefer Container Temp Updating & Monitoring" },
      { title: "Plugged Out Request" },
      { title: "Update Plugged Out Temperature" },
      { title: "Special Service Request (SSR)" },
      { title: "Trailer Weighment" },
      { title: "Container Weighment" },
      { title: "Truck Weighment" },
      { title: "Special Service Request (SSR) Edit" },
      { title: "Scan Verification" },
      { title: "Get Planned Slot" },
      { title: "Manage Hold Inventory" },
      { title: "Manage Release Inventory" },
    ],
  },
];

const Routepath = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [openMenus, setOpenMenus] = useState({});
  const nav1 = useNavigate();

  const toggleMenu = (path) => {
    setOpenMenus((prev) => ({
      ...prev,
      [path]: !prev[path],
    }));
  };

  const renderMenu = (items, parentPath = "") => {
    return (
      <ul className="submenu">
        {items.map((item, index) => {
          const currentPath = parentPath + index;
          const hasChildren = item.children;

          return (
            <li key={currentPath}>
              <div
                className="menu-item"
                onClick={() => {
                  // ✅ Added navigation logic only here
                  if (item.title === "DPD Container Gate-in") {
                    nav1("/gate-in");
                  } else if (hasChildren) {
                    toggleMenu(currentPath);
                  }
                }}
              >
                {item.title}
                {hasChildren && (
                  <FaChevronDown
                    className={`arrow ${
                      openMenus[currentPath] ? "rotate" : ""
                    }`}
                  />
                )}
              </div>

              {hasChildren && openMenus[currentPath] &&
                renderMenu(item.children, currentPath + "-")}
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <div>
      <button className="open-btn" onClick={() => setShowMenu(!showMenu)}>
        All Operations
      </button>

      {showMenu && (
        <div className="sidebar">
          {renderMenu(menuData)}
        </div>
      )}
    </div>
  );
};

export default Routepath;
