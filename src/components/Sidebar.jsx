import { NavLink } from "react-router-dom";

import {
  MdDashboard,
  MdPeople,
  MdAnalytics,
} from "react-icons/md";

import { FaRobot } from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">
        HR<span>Dashboard</span>
      </h2>

      <ul className="menu">
        <li>
          <NavLink to="/" end>
            <MdDashboard />
            <span>Dashboard</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/employees">
            <MdPeople />
            <span>Employees</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/analytics">
            <MdAnalytics />
            <span>Analytics</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/bot-analytics">
            <FaRobot />
            <span>Bot Analytics</span>
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;