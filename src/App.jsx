import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import CustomerHome from "./pages/CustomerHome.jsx";
import PainterList from "./pages/PainterList.jsx";
import PainterProfile from "./pages/PainterProfile.jsx";
import BookingForm from "./pages/BookingForm.jsx";
import CustomerBookings from "./pages/CustomerBookings.jsx";
import PainterDashboard from "./pages/PainterDashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

import "./index.css";

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />

        <div className="content">
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            <Route path="/customer/home" element={<CustomerHome />} />
            <Route path="/painters" element={<PainterList />} />
            <Route path="/painter/:id" element={<PainterProfile />} />
            <Route path="/book/:id" element={<BookingForm />} />
            <Route path="/customer/bookings" element={<CustomerBookings />} />

            <Route path="/painter/dashboard" element={<PainterDashboard />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
