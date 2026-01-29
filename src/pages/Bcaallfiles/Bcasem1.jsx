import { NavLink, Outlet } from "react-router-dom";

const Bcasem1 = () => {
  return (
    <div className="flex flex-col gap-5">
      <NavLink
        to="/courses/bca/bcasem1/bcasem1maths2024"
        style={({ isActive }) => ({ color: isActive ? "red" : "white" })}
      >
        BCA-1-SEM-BASIC MATHEMATICS-303102 - 2024
      </NavLink>

      <NavLink
        to="/courses/bca/bcasem1/bcasem1english2024"
        style={({ isActive }) => ({ color: isActive ? "red" : "white" })}
      >
        BCA-1-SEM-COMMUNICATIVE-ENGLISH-303101-2024
      </NavLink>

      <NavLink
        to="/courses/bca/bcasem1/bcasem1informationtechnology2024"
        style={({ isActive }) => ({ color: isActive ? "red" : "white" })}
      >
        BCA-1-SEM-INFORMATION-TECHNOLOGY-AND-APPLICATION-303103-2024
      </NavLink>

      <NavLink
        to="/courses/bca/bcasem1/bcasem1management2024"
        style={({ isActive }) => ({ color: isActive ? "red" : "white" })}
      >
        BCA-1-SEM-PRINCIPLE-OF-MANAGEMENT-AND-ORGANIZATION-303104-2024
      </NavLink>

      <NavLink
        to="/courses/bca/bcasem1/bcasem1python2024"
        style={({ isActive }) => ({ color: isActive ? "red" : "white" })}
      >
        BCA-1-SEM-PYTHON-PROGRAMMING-303105-2024
      </NavLink>


      <Outlet />
    </div>
  );
};

export default Bcasem1;
