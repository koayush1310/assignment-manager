import React from "react";

function AssignmentCard({ assignment }) {
  const today = new Date();
  const deadline = new Date(assignment.deadline);
  const isLate = deadline < today;

  return (
    <div className="card" style={{
      borderLeft: isLate ? "5px solid red" : "5px solid green"
    }}>
      <h3>{assignment.subject}</h3>
      <p>{assignment.year} - {assignment.semester}</p>
      <p>{assignment.type}</p>
      <p>Deadline: {assignment.deadline}</p>

      {assignment.pdf_url && (
  <button onClick={() => window.open(assignment.pdf_url, "_blank")}>
  📄 View PDF
</button>
)}
    </div>
  );
}

export default AssignmentCard;