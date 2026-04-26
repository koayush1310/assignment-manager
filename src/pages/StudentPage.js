import React, { useState, useEffect } from "react";
import AssignmentCard from "../components/AssignmentCard";
import Navbar from "../components/Navbar";
import { supabase } from "../supabaseClient";

// ❌ KEEP this for dropdown only (not for data storage)
const data = {
  "1st Year": {
    "Sem 1": [],
    "Sem 2": []
  },
  "2nd Year": {
    "Sem 3": [],
    "Sem 4": []
  },
  "3rd Year": {
    "Sem 5": [],
    "Sem 6": []
  }
};

function StudentPage() {
  const [assignments, setAssignments] = useState([]);

  const [selectedClass, setSelectedClass] = useState("CSE-A");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedSem, setSelectedSem] = useState("");

  // ✅ FIXED useEffect (fetch from Supabase)
  useEffect(() => {
    const fetchAssignments = async () => {
      const { data, error } = await supabase
        .from("assignments")
        .select("*");

      if (error) {
        console.error(error);
      } else {
        setAssignments(data);
      }
    };

    fetchAssignments();
  }, []);

  // 🔥 FILTER LOGIC (same)
  const filtered = assignments.filter(
    (a) =>
      a.class === selectedClass &&
      a.year === selectedYear &&
      a.semester === selectedSem
  );

  return (
    <>
      <Navbar title="Student Dashboard" />
      <div className="container">
        <h2>👨‍🎓 Student Dashboard</h2>

        <p>Select Year and Semester to view assignments</p>

        {/* Year */}
        <label>Year</label>
        <select
          onChange={(e) => {
            setSelectedYear(e.target.value);
            setSelectedSem("");
          }}
        >
          <option value="">Select Year</option>
          {Object.keys(data).map((year) => (
            <option key={year}>{year}</option>
          ))}
        </select>

        {/* Semester */}
        <label>Semester</label>
        <select
          onChange={(e) => setSelectedSem(e.target.value)}
          disabled={!selectedYear}
        >
          <option value="">Select Semester</option>
          {selectedYear &&
            Object.keys(data[selectedYear]).map((sem) => (
              <option key={sem}>{sem}</option>
            ))}
        </select>

        {/* Class */}
        <label>Class</label>
        <select onChange={(e) => setSelectedClass(e.target.value)}>
          <option>CSE-A</option>
          <option>CSE-B</option>
          <option>CSE-C</option>
          <option>CSE-D</option>
          <option>CSE-E</option>
          <option>CSE-F</option>
        </select>

        {/* Display */}
        {filtered.length === 0 ? (
          <p>No assignments found</p>
        ) : (
          <div className="assignment-grid">
            {filtered.map((a, index) => (
              <AssignmentCard key={index} assignment={a} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default StudentPage;