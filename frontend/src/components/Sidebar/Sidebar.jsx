import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 border-r border-gray-700 p-4">
      <nav className="flex flex-col gap-2">
        <NavLink to="/">
          <h3 className="p-1.5">Dashboard</h3>
        </NavLink>

        <NavLink to="/trading">
          <h3>Dashboard</h3>
        </NavLink>

        <NavLink to="/analytics">
          <h3>Dashboard</h3>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
