import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Info from "./pages/Info";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";
import Dashboard from "./components/Dashboard";

import Bca from "./pages/Bcaallfiles/Bca";
import Bcasem1 from "./pages/Bcaallfiles/Bcasem1";
import Bcasem2 from "./pages/Bcaallfiles/Bcasem2";
import Bcasem3 from "./pages/Bcaallfiles/Bcasem3";
import Bcasem4 from "./pages/Bcaallfiles/Bcasem4";
import Bcasem5 from "./pages/Bcaallfiles/Bcasem5";
import Bcasem6 from "./pages/Bcaallfiles/Bcasem6";
import Bcasem1maths2024 from "./pages/Bcaallfiles/bcaquestionpaperslink/Bcasem1maths2024";
import Bcasem1english2024 from "./pages/Bcaallfiles/bcaquestionpaperslink/Bcasem1english2024";
import Bcasem1informationtechnology2024 from "./pages/Bcaallfiles/bcaquestionpaperslink/Bcasem1informationtechnology2024";
import Bcasem1management2024 from "./pages/Bcaallfiles/bcaquestionpaperslink/Bcasem1management2024";
import Bcasem1python2024 from "./pages/Bcaallfiles/bcaquestionpaperslink/Bcasem1python2024";


const App = () => {
  return (
    <div className="bg-[#1d1e20] text-white">
      <Dashboard />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/info" element={<Info />} />
        <Route path="/courses" element={<Courses />}>
          <Route path="/courses/bca" element={<Bca />}>
            <Route path="/courses/bca/bcasem1" element={<Bcasem1 />}>
              <Route path="/courses/bca/bcasem1/bcasem1maths2024" element={<Bcasem1maths2024 />} />
              <Route path="/courses/bca/bcasem1/bcasem1english2024" element={<Bcasem1english2024 />} />
              <Route path="/courses/bca/bcasem1/bcasem1informationtechnology2024" element={<Bcasem1informationtechnology2024 />} />
              <Route path="/courses/bca/bcasem1/bcasem1management2024" element={<Bcasem1management2024 />} />
              <Route path="/courses/bca/bcasem1/bcasem1python2024" element={<Bcasem1python2024 />} />
            </Route>
            <Route path="/courses/bca/bcasem2" element={<Bcasem2 />} />
            <Route path="/courses/bca/bcasem3" element={<Bcasem3 />} />
            <Route path="/courses/bca/bcasem4" element={<Bcasem4 />} />
            <Route path="/courses/bca/bcasem5" element={<Bcasem5 />} />
            <Route path="/courses/bca/bcasem6" element={<Bcasem6 />} />
          </Route>
        </Route>
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
};

export default App;
