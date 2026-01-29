import { NavLink, Outlet } from "react-router-dom";

const Bca = () => {
  return (
    <div className="allcourses">
      <div className="semesterlinks">
        <NavLink
          to="/courses/bca/bcasem1"
          style={({ isActive }) => ({ color: isActive ? "white" : "black" })}
        >
          SEMESTER - 1
        </NavLink>

        <NavLink
          to="/courses/bca/bcasem2"
          style={({ isActive }) => ({ color: isActive ? "white" : "black" })}
        >
          SEMESTER - 2
        </NavLink>

        <NavLink
          to="/courses/bca/bcasem3"
          style={({ isActive }) => ({ color: isActive ? "white" : "black" })}
        >
          SEMESTER - 3
        </NavLink>

        <NavLink
          to="/courses/bca/bcasem4"
          style={({ isActive }) => ({ color: isActive ? "white" : "black" })}
        >
          SEMESTER - 4
        </NavLink>

        <NavLink
          to="/courses/bca/bcasem5"
          style={({ isActive }) => ({ color: isActive ? "white" : "black" })}
        >
          SEMESTER - 5
        </NavLink>

        <NavLink
          to="/courses/bca/bcasem6"
          style={({ isActive }) => ({ color: isActive ? "white" : "black" })}
        >
          SEMESTER - 6
        </NavLink>
      </div>

      <Outlet />
    </div>
  );
};

export default Bca;
