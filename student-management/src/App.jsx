
import { useState, useCallback } from "react";

import Header from "./Components/Header";
import StudentList from "./Components/StudentList";
import Modal from "./Components/Modal";
import StudentDetails from "./Components/StudentDetails";
import "./App.css";

function App() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const students = [
    {
      name: "Rahul Kumar",
      regNo: "23CSE101",
      department: "Computer Science",
      cgpa: 9.2,
      status: "Excellent"
    },
    {
      name: "Priya Sharma",
      regNo: "23CSE102",
      department: "Information Technology",
      cgpa: 8.7,
      status: "Good"
    },
    {
      name: "Arjun Reddy",
      regNo: "23CSE103",
      department: "Computer Science",
      cgpa: 7.5,
      status: "Average"
    },
    {
      name: "Sneha Rao",
      regNo: "23CSE104",
      department: "Electronics",
      cgpa: 9.5,
      status: "Excellent"
    }
  ];

  const handleSelectStudent = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  }, []);

  return (
    <div>
      <Header />

      <main className="container">
        <h2>Student Records</h2>

        <StudentList
          students={students}
          onSelectStudent={handleSelectStudent}
        />

        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        >
          <StudentDetails
            student={selectedStudent}
            onClose={handleCloseModal}
          />
        </Modal>
      </main>
    </div>
  );
}

export default App;
