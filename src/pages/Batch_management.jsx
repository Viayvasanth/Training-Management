
import '../styles/batch.css'
import React, { useState, useContext } from "react";
import { v4 as uuidv4 } from "uuid";
import { AppContext } from "../context/AppProvider";

const Batch_management = () => {

  const {
    Batcharray,
    setBatcharray,
    coursearrays,
    studentarray
  } = useContext(AppContext);

  const [batch, setbatch] = useState("");
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [dates, setdates] = useState({ start: "", end: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setdates(prev => ({ ...prev, [name]: value }));
  };

  const handlesubmit = (e) => {
    e.preventDefault();

    if (!batch.trim() || !selectedCourseId || !dates.start || !dates.end) {
      alert("All fields required.");
      return;
    }

    // Validate course exists
    const validCourse = coursearrays.some(c => c.No === selectedCourseId);
    if (!validCourse) {
      alert("Invalid course selected.");
      return;
    }

    // Prevent duplicate batch under same course
    const duplicate = Batcharray.some(b =>
      b.courseId === selectedCourseId &&
      b.batch.trim().toLowerCase() === batch.trim().toLowerCase()
    );

    if (duplicate) {
      alert("Duplicate batch under same course.");
      return;
    }

    const newBatch = {
      No: uuidv4(),
      batch: batch.trim(),
      courseId: selectedCourseId,
      start: dates.start,
      end: dates.end
    };

    setBatcharray(prev => [...prev, newBatch]);

    setbatch("");
    setSelectedCourseId("");
    setdates({ start: "", end: "" });
  };

  const deletebatch = (id) => {

    // Prevent delete if students assigned
    const hasStudents = studentarray.some(s =>
      s.batchId === id
    );

    if (hasStudents) {
      alert("Students assigned. Cannot delete batch.");
      return;
    }

    if (window.confirm("Delete this batch?")) {
      setBatcharray(prev =>
        prev.filter(item => item.No !== id)
      );
    }
  };

  const getCourseName = (id) => {
    const found = coursearrays.find(c => c.No === id);
    return found ? found.Course : "Unknown";
  };

  return (
    <div>
      <h1>Batch Management</h1>

      <form onSubmit={handlesubmit}>
        <label>
          Batch:
          <input
            type="text"
            value={batch}
            onChange={(e) => setbatch(e.target.value)}
          />
        </label>

        <label>
          Course:
          <select
            value={selectedCourseId}
            onChange={(e) => setSelectedCourseId(e.target.value)}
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
          Start Date:
          <input
            type="date"
            name="start"
            value={dates.start}
            onChange={handleChange}
          />
        </label>

        <label>
          End Date:
          <input
            type="date"
            name="end"
            min={dates.start}
            value={dates.end}
            onChange={handleChange}
          />
        </label>

        <button className='Add' type="submit">Submit</button>
      </form>
      <h2>Batch List</h2>

      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Batch</th>
            <th>Course</th>
            <th>Start</th>
            <th>End</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {Batcharray.length > 0 ? (
            Batcharray.map((item, index) => (
              <tr key={item.No}>
                <td>{index + 1}</td>
                <td>{item.batch}</td>
                <td>{getCourseName(item.courseId)}</td>
                <td>{item.start}</td>
                <td>{item.end}</td>
                <td>
                  <button  className="Delete" onClick={() => deletebatch(item.No)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No batches available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Batch_management;