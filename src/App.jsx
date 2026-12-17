import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Notification from "./Components/Notification/Notification";
import Sign_Up from "./Components/Sign_Up/Sign_Up";
import Login from "./Components/Login/Login";
import FindDoctorSearch from "./Components/FindDoctorSearch/FindDoctorSearch";
import AppointmentFormIC from "./Components/InstantConsultationBooking/AppointmentFormIC/AppointmentFormIC";
import GiveReviews from "./Components/ReviewForm/GiveReviews";
import ProfileCard from "./Components/ProfileCard/ProfileCard";
import DoctorCard from "./Components/DoctorCard/DoctorCard";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Notification>
          <Routes>
            <Route path="/" element={<FindDoctorSearch />} />
            <Route path="/signup" element={<Sign_Up />} />
            <Route path="/login" element={<Login />} />
            <Route path="/appointments" element={<DoctorCard />} />
            <Route path="/instant-consultation" element={<AppointmentFormIC />} />
            <Route path="/reviews" element={<GiveReviews />} />
            <Route path="/profile" element={<ProfileCard />} />
          </Routes>
        </Notification>
      </BrowserRouter>
    </div>
  );
}

export default App;
