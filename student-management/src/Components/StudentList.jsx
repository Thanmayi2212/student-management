import React from 'react';
import StudentCard from './StudentCard';
const StudentList = ({ students, onSelectStudent }) => {
    return (
        <div>
    <div className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.regNo}
          student={student}
          onViewDetails={() => onSelectStudent(student)}
        />
      ))}
    </div>
        </div>
    );
}
export default StudentList;