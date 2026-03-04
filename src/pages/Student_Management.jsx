import React, { useState, useContext } from "react";
import { v4 as uuidv4 } from "uuid";
import { AppContext } from "../context/AppProvider";

const Student_Management = () => {

  const {
    studentarray,
    setStudentarray,
    coursearrays,
    Batcharray
  } = useContext(AppContext);

  const [name, setName] = useState("");
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [selectedBatchId, setSelectedBatchId] = useState("");

  // Filter batches based on selected course
  const filteredBatches = Batcharray.filter(
    b => b.courseId === selectedCourseId
  );


  //submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !selectedCourseId || !selectedBatchId) {
      alert("All fields required.");
      return;
    }

    // Validate batch belongs to selected course
    const validBatch = Batcharray.some(
      b => b.No === selectedBatchId && b.courseId === selectedCourseId
    );

    if (!validBatch) {
      alert("Invalid batch selection.");
      return;
    }

    // Prevent duplicate student in same batch
    const duplicate = studentarray.some(
      s =>
        s.name.trim().toLowerCase() === name.trim().toLowerCase() &&
        s.batchId === selectedBatchId
    );

    if (duplicate) {
      alert("Student already exists in this batch.");
      return;
    }

    //adding new students
    const newStudent = {
      No: uuidv4(),
      name: name.trim(),
      courseId: selectedCourseId,
      batchId: selectedBatchId
    };

    setStudentarray(prev => [...prev, newStudent]);

    setName("");
    setSelectedCourseId("");
    setSelectedBatchId("");
  };

  //delete student
  const deleteStudent = (id) => {
    if (window.confirm("Delete this student?")) {
      setStudentarray(prev =>
        prev.filter(s => s.No !== id)
      );
    }
  };

  const getCourseName = (id) => {
    const found = coursearrays.find(c => c.No === id);
    return found ? found.Course : "Unknown";
  };

  const getBatchName = (id) => {
    const found = Batcharray.find(b => b.No === id);
    return found ? found.batch : "Unknown";
  };

  return (
    <div>
      <h1>Student Management</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Student Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label>
          Course:
          <select
            value={selectedCourseId}
            onChange={(e) => {
              setSelectedCourseId(e.target.value);
              setSelectedBatchId(""); // reset batch
            }}
          >
            <option value="">Select Course</option>
            {coursearrays.map(c => (
              <option key={c.No} value={c.No}>
                {c.Course}
              </option>
            ))}
          </select>
        </label>

        <label>
          Batch:
          <select
            value={selectedBatchId}
            onChange={(e) => setSelectedBatchId(e.target.value)}
            disabled={!selectedCourseId}
          >
            <option value="">Select Batch</option>
            {filteredBatches.map(b => (
              <option key={b.No} value={b.No}>
                {b.batch}
              </option>
            ))}
          </select>
        </label>

        <button className="Add" type="submit">Add Student</button>
      </form>

      <hr />
      <h2>Students List</h2>

      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Name</th>
            <th>Course</th>
            <th>Batch</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {studentarray.length > 0 ? (
            studentarray.map((s, index) => (
              <tr key={s.No}>
                <td>{index + 1}</td>
                <td>{s.name}</td>
                <td>{getCourseName(s.courseId)}</td>
                <td>{getBatchName(s.batchId)}</td>
                <td>
                  <button className="Delete" onClick={() => deleteStudent(s.No)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No students available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Student_Management;