import React, { useState } from "react";

const initialReports = [
  {
    id: "1",
    serialNumber: 1,
    doctorName: "Dr. Sarah Mitchell",
    doctorSpeciality: "General Physician",
  },
  {
    id: "2",
    serialNumber: 2,
    doctorName: "Dr. James Carter",
    doctorSpeciality: "Cardiology",
  },
];

function GiveReviews({ reports = initialReports }) {
  const [activeReportId, setActiveReportId] = useState(null);
  const [reviews, setReviews] = useState({});
  const [showWarning, setShowWarning] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    review: "",
    rating: 0,
  });

  // Check if a review has already been submitted for a specific report
  const hasSubmittedReview = (reportId) => Boolean(reviews[reportId]);

  const handleOpenForm = (reportId) => {
    if (hasSubmittedReview(reportId)) return;
    setActiveReportId(reportId);
    setShowWarning(false);
    setFormData({ name: "", review: "", rating: 0 });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRatingChange = (ratingValue) => {
    setFormData({ ...formData, rating: ratingValue });
  };

  // Save/update per-report review state and disable the Give Review control
  const handleSaveReview = (e, reportId) => {
    e.preventDefault();
    if (formData.name.trim() && formData.review.trim() && formData.rating > 0) {
      setShowWarning(false);
      setReviews((prevReviews) => ({
        ...prevReviews,
        [reportId]: {
          name: formData.name,
          review: formData.review,
          rating: formData.rating,
          submitted: true,
        },
      }));
      setActiveReportId(null);
      setFormData({ name: "", review: "", rating: 0 });
    } else {
      setShowWarning(true);
    }
  };

  return (
    <div className="reviews-container">
      <h2>Reviews</h2>
      <table className="reviews-table">
        <thead>
          <tr>
            <th>Serial Number</th>
            <th>Doctor Name</th>
            <th>Doctor Speciality</th>
            <th>Provide Feedback</th>
            <th>Review Given</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => {
            const reportReview = reviews[report.id];
            const isReviewed = hasSubmittedReview(report.id);

            return (
              <tr key={report.id}>
                <td>{report.serialNumber}</td>
                <td>{report.doctorName}</td>
                <td>{report.doctorSpeciality}</td>
                <td>
                  <button
                    type="button"
                    className="give-review-btn"
                    onClick={() => handleOpenForm(report.id)}
                    disabled={isReviewed}
                  >
                    {isReviewed ? "Review Submitted" : "Click Here"}
                  </button>
                </td>
                <td>
                  {reportReview ? (
                    <div className="submitted-review">
                      <strong>{reportReview.name}</strong> ({reportReview.rating}/5):{" "}
                      {reportReview.review}
                    </div>
                  ) : (
                    <span>No review yet</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {activeReportId && !hasSubmittedReview(activeReportId) && (
        <form
          className="review-form"
          onSubmit={(e) => handleSaveReview(e, activeReportId)}
        >
          <h3>Give Your Review</h3>
          {showWarning && (
            <p className="warning" style={{ color: "red" }}>
              Please fill out all fields and select a rating.
            </p>
          )}
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="review">Review:</label>
            <textarea
              id="review"
              name="review"
              value={formData.review}
              onChange={handleChange}
              placeholder="Write your review"
              required
            />
          </div>
          <div className="form-group">
            <label>Rating:</label>
            <div className="rating-selector">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => handleRatingChange(star)}
                  style={{ color: star <= formData.rating ? "gold" : "gray" }}
                >
                  â˜…
                </button>
              ))}
            </div>
          </div>
          <button
            type="submit"
            disabled={hasSubmittedReview(activeReportId)}
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
}

export default GiveReviews;
