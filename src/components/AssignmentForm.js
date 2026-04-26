import React, { useState } from "react";

const data = {
  "1st Year": {
    "Sem 1": ["Communicative English", "Linear Algebra & Calculus", "Engineering Physics", "Basic Electrical and Electronics Engineering"],
    "Sem 2": ["Chemistry", "Data Structures", "Engineering Graphics"]
  },
  "2nd Year": {
    "Sem 3": ["DBMS", "Java", "DM&GT", "DL&CO"],
    "Sem 4": ["OS", "ADS&AA", "DTI", "ME&FA"]
  },
  "3rd Year": {
    "Sem 5": ["DW&DM", "CN", "FLAT", "Employability Skills"],
    "Sem 6": ["Compiler Design", "Cloud Computing", "C&NS"]
  }
};

function AssignmentForm({ addAssignment }) {

  const [form, setForm] = useState({
    year: "",
    semester: "",
    subject: "",
    type: "Assignment 1",
    class: "CSE-A",
    deadline: "",
    file: null
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Only PDF files allowed");
      return;
    }

    setForm({ ...form, file });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addAssignment(form);
  };

  return (
    <form onSubmit={handleSubmit} className="card">

      <div className="form-group">
        <label>Year</label>
        <select name="year" onChange={handleChange}>
          <option value="">Select Year</option>
          {Object.keys(data).map((year) => (
            <option key={year}>{year}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Semester</label>
        <select name="semester" onChange={handleChange} disabled={!form.year}>
          <option value="">Select Semester</option>
          {form.year &&
            Object.keys(data[form.year]).map((sem) => (
              <option key={sem}>{sem}</option>
            ))}
        </select>
      </div>

      <div className="form-group">
        <label>Subject</label>
        <select name="subject" onChange={handleChange} disabled={!form.semester}>
          <option value="">Select Subject</option>
          {form.year &&
            form.semester &&
            data[form.year][form.semester].map((sub) => (
              <option key={sub}>{sub}</option>
            ))}
        </select>
      </div>

      <div className="form-group">
        <label>Assignment Type</label>
        <select name="type" onChange={handleChange}>
          <option>Assignment 1</option>
          <option>Assignment 2</option>
        </select>
      </div>

      <div className="form-group">
        <label>Class</label>
        <select name="class" onChange={handleChange}>
          <option>CSE-A</option>
          <option>CSE-B</option>
          <option>CSE-C</option>
          <option>CSE-D</option>
          <option>CSE-E</option>
          <option>CSE-F</option>
        </select>
      </div>

      <div className="form-group">
        <label>Deadline</label>
        <input type="date" name="deadline" onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Upload PDF</label>
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
        />
      </div>

      <button type="submit">Add Assignment</button>
    </form>
  );
}

export default AssignmentForm;