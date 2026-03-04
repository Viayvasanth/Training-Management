import React, { useState, useContext } from "react";
import { v4 as uuidv4 } from "uuid";
import { AppContext } from "../context/AppProvider";

const Course_Management = () => {

  const {
    coursearrays,
    setCoursearrays,
    subjectarray,
    Batcharray
  } = useContext(AppContext);

  const [Course, setCourse] = useState("");
  const [selectedSubjectId, setSelectedSubjectId] = useState("");
  const [tempSubjects, setTempSubjects] = useState([]);

  // Add subject to temporary list
  const addSubjectToCourse = (e) => {
    e.preventDefault();

    if (!selectedSubjectId) return;

    // prevent duplicate subject inside same course
    if (tempSubjects.includes(selectedSubjectId)) {
      alert("Subject already added to this course.");
      return;
    }

    setTempSubjects(prev => [...prev, selectedSubjectId]);
    setSelectedSubjectId("");
  };

  // Add course
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!Course.trim() || tempSubjects.length === 0) {
      alert("Course name and at least one subject required.");
      return;
    }

    // prevent duplicate course names
    const duplicateCourse = coursearrays.some(c =>
      c.Course.toLowerCase() === Course.toLowerCase()
    );

    if (duplicateCourse) {
      alert("Course already exists.");
      return;
    }

    const newCourse = {
      No: uuidv4(),
      Course: Course,
      Subject: tempSubjects   // storing subject IDs
    };

    console.log("TempSubjects:", tempSubjects);

    setCoursearrays(prev => [...prev, newCourse]);

    setCourse("");
    setTempSubjects([]);
  };

  // Delete course (check batches)
  const deleteCourse = (id) => {

    const hasBatch = Batcharray.some(batch =>
      batch.courseId === id
    );

    if (hasBatch) {
      alert("Cannot delete. Batches exist under this course.");
      return;
    }

    if (window.confirm("Are you sure you want to delete this course?")) {
      setCoursearrays(prev =>
        prev.filter(course => course.No !== id)
      );
    }
  };

  // Helps to get subject name from ID
  const getSubjectName = (id) => {
    const found = subjectarray.find(s => s.No === id);
    return found ? found.subject : "Unknown";
  }

  const clearAll = () => {
    if (window.confirm("Clear all courses?")) {
      setCoursearrays([]);
    }
  };

  return (
    <div>
      <h1>Course Management</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Enter Course :
          <input
            type="text"
            value={Course}
            placeholder="Enter..."
            onChange={(e) => setCourse(e.target.value)}
          />
        </label>

        <div>
          <label>
            Select Subject :
            <select
              value={selectedSubjectId}
              onChange={(e) => setSelectedSubjectId(e.target.value)}
            >
              <option value="">Select Subject</option>
              {subjectarray.map(sub => (
                <option key={sub.No} value={sub.No}>
                  {sub.subject}
                </option>
              ))}
            </select>
          </label> &nbsp;&nbsp;

          <button className="Add" onClick={addSubjectToCourse}>
            Add Subject
          </button>
        </div>

        {/* Temporary selected subjects */}
        {tempSubjects.length > 0 && (
          <ul>
            {tempSubjects.map(id => (
              <li key={id}>{getSubjectName(id)}</li>
            ))}
          </ul>
        )}

        <button className="Add" type="submit">Add Course</button>
      </form>

      <hr />

      <div className='clear'>
        <h3>Current Courses</h3>
          {coursearrays.length > 0 && (
            <button onClick={()=>clearAll} className='btn-clear'>
              Clear All
            </button>
          )}
        </div>

      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Course</th>
            <th>Subjects</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {coursearrays.length > 0 ? (
            coursearrays.map((item, index) => (
              <tr key={item.No}>
                <td>{index + 1}</td>
                <td>{item.Course}</td>
                <td>
                  {item.Subject && Array.isArray(item.Subject)
                ?
                  item.Subject.map(id => getSubjectName(id)).join(", ") : ""}
                </td>
                <td>
                  <button className="Delete"onClick={() => deleteCourse(item.No)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No Courses Available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Course_Management;