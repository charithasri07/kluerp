import React, { useState } from 'react';
import './StudentFeedbackForm.css';

export default function StudentFeedbackForm() {
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    subject: '',
    facultyName: '',
    feedback: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, studentId, subject, facultyName, feedback } = formData;
    if (!name || !studentId || !subject || !facultyName || !feedback) {
      alert('⚠ Please fill in all fields!');
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', studentId: '', subject: '', facultyName: '', feedback: '' });
    setSubmitted(false);
  };

  return (
    <div className="feedback-wrapper">
      {!submitted ? (
        <form className="feedback-form" onSubmit={handleSubmit}>
          <h2 className="form-title">Student Feedback Form</h2>

          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />

          <label>Student ID</label>
          <input
            type="text"
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
            placeholder="Enter your Student ID"
          />

          <label>Subject</label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Enter Subject"
          />

          <label>Faculty Name</label>
          <input
            type="text"
            name="facultyName"
            value={formData.facultyName}
            onChange={handleChange}
            placeholder="Enter faculty name"
          />

          <label>Feedback</label>
          <textarea
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            placeholder="Enter your feedback"
          ></textarea>

          <button type="submit" className="submit-btn">Submit</button>
          <button type="button" className="reset-btn" onClick={handleReset}>Reset</button>
        </form>
      ) : (
        <div className="thankyou-box">
          <h2>🎉 Thank you for submitting your feedback!</h2>
          <button className="reset-btn" onClick={handleReset}>Submit Another</button>
        </div>
      )}
    </div>
  );
}