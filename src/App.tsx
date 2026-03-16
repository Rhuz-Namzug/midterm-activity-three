import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Register from "./Pages/Register";
import StudentDetails from "./Components/StudentDetails";

function App() {

  return (
    <Router>

      <Navbar />

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/student/:id" element={<StudentDetails />} />
      </Routes>

    </Router>
  );
}

export default App;