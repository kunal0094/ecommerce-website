import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // includes Popper + Bootstrap JS

import Navber from "./components/Navber";
import { Outlet } from "react-router-dom";
import Footer from "./components/Footer";

function App() {
  return (
    <>
       <Navber />
        <Outlet />
        <Footer />
    </>
  );
}

export default App;
