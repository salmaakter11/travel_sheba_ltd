import { Routes, Route } from "react-router-dom";

// Importing common layout components
import Header from "./Pages/HeaderFooter/Header";
import Footer from "./Pages/HeaderFooter/Footer";

// Importing page components
import Flight from "./Pages/Flight/Flight";
import Hotel from "./Pages/Hotel/Hotel";
import Holyday from "./Pages/Holyday/Holyday";
import Contact from "./Pages/Contact/Contact";
import About from "./Pages/About/About";
import Login from "./Pages/Account/Login";
import Register from "./Pages/Account/Register";
import HotelDetails from "./Pages/Hotel/HotelDetails/HotelDetails";
import HolydayDetails from "./Pages/Holyday/HolydayDetails/HolydayDetails";

// Main App component
function App() {
  return (
    <div className="app">
      {/* Header */}
      <Header />

      {/* Defining all application routes */}
      <Routes>
        {/* Home and Flight page - both show Flight component */}
        <Route path="/" element={<Flight />} />
        <Route path="/flight" element={<Flight />} />

        {/* Hotel list and details pages */}
        <Route path="/hotel" element={<Hotel />} />
        <Route path="/hotel-details" element={<HotelDetails />} />

        {/* Holiday list and tour details pages */}
        <Route path="/holiday" element={<Holyday />} />
        <Route path="/tour-details" element={<HolydayDetails />} />

        {/* Contact and About Us pages */}
        <Route path="/contact" element={<Contact />} />
        <Route path="/about-us" element={<About />} />
        
        {/* Login and Register pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      {/* Footer  */}
      <Footer />
    </div>
  );
}

// Exporting the App component
export default App;
