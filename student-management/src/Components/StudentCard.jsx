import React from 'react';

const StudentCard = ({ student, onViewDetails }) => {
    return (
        <div>
    <div className="student-card">
      <h3>{student.name}</h3>

      <p><b>Register No:</b> {student.regNo}</p>
      <p><b>Department:</b> {student.department}</p>
      <p><b>CGPA:</b> {student.cgpa}</p>

      <p>
        <b>Status:</b> {student.status}
      </p>

      <button onClick={onViewDetails}>
        View Details
      </button>
    </div>
        </div>
    );
}
export default StudentCard;