import { MdDashboard } from "react-icons/md";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">
        HR<span>Dashboard</span>
      </h2>

      

      <ul className="menu">
  <li className="active">
    <MdDashboard/>
     Dashboard</li>
</ul>
    </div>
  );
}

export default Sidebar;