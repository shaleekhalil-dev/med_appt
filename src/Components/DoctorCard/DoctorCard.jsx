import React, { useState } from "react";
import AppointmentForm from "../AppointmentForm/AppointmentForm";

const DoctorCard = ({
  name = "Dr. Sarah Mitchell",
  speciality = "General Physician",
  experience = 12,
  ratings = "4.8/5",
}) => {
  const [showModal, setShowModal] = useState(false);
  const [appointments, setAppointments] = useState([]);

  const handleFormSubmit = (appointmentData) => {
    const newAppointment = {
      id: Date.now().toString(),
      ...appointmentData,
    };
    const updatedAppointments = [...appointments, newAppointment];
    setAppointments(updatedAppointments);
    localStorage.setItem("doctorData", JSON.stringify({ name, speciality }));
    localStorage.setItem(name, JSON.stringify(newAppointment));
    setShowModal(false);
  };

  const handleCancel = (appointmentId) => {
    const updatedAppointments = appointments.filter(
      (appointment) => appointment.id !== appointmentId
    );
    setAppointments(updatedAppointments);
    localStorage.removeItem(name);
    localStorage.removeItem("doctorData");
  };

  return (
    <div className="doctor-card-container">
      <div className="doctor-card-details">
        <div className="doctor-card-detail-name">{name}</div>
        <div className="doctor-card-detail-speciality">{speciality}</div>
        <div className="doctor-card-detail-experience">{experience} years experience</div>
        <div className="doctor-card-detail-ratings">Ratings: {ratings}</div>
      </div>

      <div className="doctor-card-options-container">
        <button
          className={`book-appointment-btn ${appointments.length > 0 ? "cancel-appointment" : ""}`}
          onClick={() => setShowModal(!showModal)}
        >
          {appointments.length > 0 ? "Cancel Appointment" : "Book Appointment"}
        </button>

        {showModal && (
          <div className="appointment-modal">
            {appointments.length > 0 ? (
              <div>
                <h3>Appointment Booked!</h3>
                {appointments.map((appointment) => (
                  <div className="bookedInfo" key={appointment.id}>
                    <p>Name: {appointment.name}</p>
                    <p>Phone Number: {appointment.phoneNumber}</p>
                    <p>Date: {appointment.date}</p>
                    <p>Time: {appointment.time}</p>
                    <button onClick={() => handleCancel(appointment.id)}>
                      Cancel Appointment
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <AppointmentForm
                doctorName={name}
                doctorSpeciality={speciality}
                onSubmit={handleFormSubmit}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorCard;
