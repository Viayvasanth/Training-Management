import React, { useContext } from "react";
import { AppContext } from "../context/AppProvider";
import "../styles/dashboard.css";

const Dashboard = () => {

  const {
    subjectarray,
    coursearrays,
    Batcharray,
    studentarray
  } = useContext(AppContext);

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Dashboard</h1>

      <div className="dashboard-grid">
        <div className="dash-1">
        <div className="card subjects">
          <h3>Total Subjects</h3>
          <p>{subjectarray.length}</p>
        </div>

        <div className="card courses">
          <h3>Total Courses</h3>
          <p>{coursearrays.length}</p>
        </div>
        </div>

        <div className="dash-1">
        <div className="card batches">
          <h3>Total Batches</h3>
          <p>{Batcharray.length}</p>
        </div>

        <div className="card students">
          <h3>Total Students</h3>
          <p>{studentarray.length}</p>
        </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;