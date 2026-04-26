import React from "react";
import AssignmentForm from "../components/AssignmentForm";
import Navbar from "../components/Navbar";
import { supabase } from "../supabaseClient";

function FacultyPage() {

  const addAssignment = async (assignment) => {

    let pdfUrl = "";

    // 🔹 Upload PDF
    if (assignment.file) {
      const fileName = Date.now() + "-" + assignment.file.name;

      const { error: uploadError } = await supabase
        .storage
        .from("assignments")
        .upload(fileName, assignment.file);

      if (uploadError) {
        console.error(uploadError);
        alert("File upload failed");
        return;
      }

      const { data: publicUrlData } = supabase
        .storage
        .from("assignments")
        .getPublicUrl(fileName);

      pdfUrl = publicUrlData.publicUrl;
    }

    // 🔹 Insert into DB
    const { error } = await supabase
      .from("assignments")
      .insert([
        {
          year: assignment.year,
          semester: assignment.semester,
          subject: assignment.subject,
          type: assignment.type,
          class: assignment.class,
          deadline: assignment.deadline,
          pdf_url: pdfUrl,
        },
      ]);

    if (error) {
      console.error(error);
      alert("Error saving assignment");
    } else {
      alert("Assignment + PDF uploaded successfully!");
    }
  };

  return (
    <>
      <Navbar title="Faculty Dashboard" />
      <div className="container">
        <h2>👨‍🏫 Faculty Dashboard</h2>
        <AssignmentForm addAssignment={addAssignment} />
      </div>
    </>
  );
}

export default FacultyPage;