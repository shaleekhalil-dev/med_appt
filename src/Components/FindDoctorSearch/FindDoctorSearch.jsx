import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const initSpecialities = [
  "Dentist",
  "Gynecologist/obstetrician",
  "General Physician",
  "Dermatologist",
  "Ear-nose-throat (ent) Specialist",
  "Homeopath",
  "Ayurveda",
];

const FindDoctorSearch = ({ onSearch }) => {
  const [doctorResultHidden, setDoctorResultHidden] = useState(true);
  const [searchDoctor, setSearchDoctor] = useState("");
  const [specialities] = useState(initSpecialities);
  const navigate = useNavigate();

  const handleDoctorSelect = (speciality) => {
    setSearchDoctor(speciality);
    setDoctorResultHidden(true);
    if (onSearch) {
      onSearch(speciality);
    }
    navigate(`/appointments?speciality=${encodeURIComponent(speciality)}`);
  };

  return (
    <div className="finddoctor">
      <h1>Find a doctor and Consult instantly</h1>
      <div className="doctor-search-box">
        <input
          type="text"
          className="search-doctor-input-box"
          placeholder="Search doctors by specialty..."
          onFocus={() => setDoctorResultHidden(false)}
          onBlur={() => setTimeout(() => setDoctorResultHidden(true), 200)}
          value={searchDoctor}
          onChange={(e) => {
            setSearchDoctor(e.target.value);
            if (onSearch) onSearch(e.target.value);
          }}
        />
        <div className="search-doctor-input-results" hidden={doctorResultHidden}>
          {specialities
            .filter((s) => s.toLowerCase().includes(searchDoctor.toLowerCase()))
            .map((speciality) => (
              <div
                className="search-doctor-result-item"
                key={speciality}
                onMouseDown={() => handleDoctorSelect(speciality)}
              >
                <span>{speciality}</span>
                <span>SPECIALITY</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default FindDoctorSearch;
