import React from "react";
import { useNavigate } from "react-router-dom";
import teacherIcon from "../icons/teacher.png";
import studentIcon from "../icons/reading.png"

function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="home-container">
        <h1 className="home-title">Assignment Management System</h1>
        <div className="role-cards">
          <div className="role-card" onClick={() => navigate("/faculty")}>
            <img src={teacherIcon} alt="Faculty" width="60"></img>
            <h3>Faculty</h3>
          </div>
          <div className="role-card" onClick={() => navigate("/student")}>
            <img src={studentIcon} alt="Student" width="60"></img>
            <h3>Student</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoleSelection;