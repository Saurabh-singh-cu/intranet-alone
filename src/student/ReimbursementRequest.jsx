"use client";

import React, { useState } from "react";
import "./ReimbursementRequest.css";
import apiClient from "../config/apiClient";


const ReimbursementRequest = () => {
  const [teamSize, setTeamSize] = useState(1);
  const [uids, setUids] = useState([""]);
  const [formData, setFormData] = useState({
    leaderName: "",
    uid: "",
    department: "",
    contactNumber: "",
    personalEmail: "",
    officialEmail: "",
    teamName: "",
    competitionName: "",
    location: "",
    startDate: "",
    endDate: "",
    position: "",
    prizeAmount: "",
  });

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleTeamSizeChange = (e) => {
    const size = parseInt(e.target.value);
    setTeamSize(size);
    setUids(Array(size).fill(""));
  };

  const handleUidChange = (index, value) => {
    const updatedUids = [...uids];
    updatedUids[index] = value;
    setUids(updatedUids);
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        ...formData,
        teamSize,
        teamUIDs: uids,
      };

      const response = await apiClient.post("/reimbursement-request/", payload);
      alert("Reimbursement Request Submitted Successfully!");
    } catch (error) {
      console.error("Submission failed:", error);
      alert("Failed to submit request. Try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1F2937]">New Reimbursement Request</h1>
          <p className="text-lg font-semibold text-gray-700 mt-1">
  Please fill in the student team details below to submit your reimbursement request.
</p>

        </div>

        <div className="space-y-8">
          {/* Student Leader Details */}
          <div className="section bg-white rounded-xl shadow-md p-6">
    <h2 className="text-xl font-semibold text-[#6A62FF] mb-4">Student Leader Details</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <input type="text" placeholder="Name" className="input" />
      <input type="text" placeholder="UID" className="input" />
      
      {/* Department Dropdown */}
      <select className="input">
        <option value="">Select Department</option>
        <option>Industrial Design</option>
        <option>Fine Arts</option>
        <option>Fashion & Design</option>
        <option>UCLAH</option>
        <option>Architecture</option>
        <option>Animation, VFX & Gaming</option>
        <option>Psychology</option>
        <option>Film Studies</option>
        <option>UIIMS</option>
        <option>TTM</option>
        <option>HHM</option>
        <option>Airlines</option>
        <option>BA-LLB</option>
        <option>BBA-LLB</option>
        <option>B.COM-LLB</option>
        <option>LLB-LLM</option>
        <option>Commerce</option>
        <option>BBA</option>
        <option>MBA</option>
        <option>AIT- MBA</option>
        <option>CDOE</option>
        <option>Pro VC Academic Affairs</option>
        <option>Chemistry</option>
        <option>Mathematics</option>
        <option>Physics</option>
        <option>Bio-Technology</option>
        <option>Bio- Sciences</option>
        <option>Agriculture</option>
        <option>Computer Science & Engineering 2nd Year</option>
        <option>Computer Science & Engineering 3rd Year</option>
        <option>Computer Science & Engineering 4th Year</option>
        <option>ENGINEERING FOUNDATION 5</option>
        <option>ENGINEERING FOUNDATION 2</option>
        <option>ENGINEERING FOUNDATION 3</option>
        <option>Civil Engineering</option>
        <option>Automobile Engineering</option>
        <option>Electronics & Communication Engineering</option>
        <option>Electrical Engineering</option>
        <option>Biotechnology & Food Engineering</option>
        <option>Global School of Finance & Accounting</option>
        <option>Economics</option>
        <option>DCPD</option>
        <option>AIT - CSE - AIML</option>
        <option>ME - CSE</option>
        <option>English</option>
        <option>BBA APEX</option>
        <option>Animation, VFX & Gaming (UIFVA)</option>
        <option>DSW</option>
        <option>Mechanical Engineering</option>
        <option>Petroleum Engineering</option>
        <option>Chemical Engineering</option>
        <option>Mechatronics Engineering</option>
        <option>Aerospace Engineering</option>
        <option>UIC_BCA</option>
        <option>UIC_MCA</option>
        <option>AIT- CSE</option>
        <option>ENGINEERING FOUNDATION 1</option>
        <option>ENGINEERING FOUNDATION 4</option>
        <option>UIPS</option>
        <option>Forensic Science and Toxicology</option>
        <option>Physiotherapy</option>
        <option>Medical Lab Technology</option>
        <option>Optometry</option>
        <option>Nursing</option>
        <option>Nutrition & Dietetics</option>
        <option>UITTR</option>
        <option>UIPES</option>
        <option>Interior Design</option>
      </select>
      <input type="text" placeholder="Contact Number" className="input" />
      <input type="email" placeholder="Personal Email" className="input" />
      <input type="email" placeholder="Official CU Email (example@cuchd.in)" className="input" />
    </div>
  </div>

          {/* Team Details */}
          <div className=" section bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-[#6A62FF] mb-4">Team Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Team Name" className="input" />
              <select className="input" value={teamSize} onChange={handleTeamSizeChange}>
                {Array.from({ length: 10 }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </div>

            {/* UID Inputs */}
          <div className="uid-inputs">
  {uids.map((uid, index) => (
    <input
      key={index}
      type="text"
      placeholder={`UID of Member ${index + 1}`}
      className="input"
      value={uid}
      onChange={(e) => handleUidChange(index, e.target.value)}
    />
  ))}
</div>

          </div>

          {/* Competition Details */}
          <div className="section bg-white rounded-xl shadow-md p-6">
  <h2 className="text-xl font-semibold text-[#6A62FF] mb-4">Competition Details</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <input type="text" placeholder="Competition Name" className="input" />
    <input type="text" placeholder="Location" className="input" />

    <div className="date-input-wrapper">
      <label className="date-label">Start Date</label>
      <input type="date" className="input custom-date" />
    </div>

    <div className="date-input-wrapper">
      <label className="date-label">End Date</label>
      <input type="date" className="input custom-date" />
    </div>

    <input type="text" placeholder="Position/Prize" className="input" />
    <input type="number" placeholder="Prize Amount (If Any)" className="input" />
  </div>
</div>


          {/* Submit Button */}
          <div className="text-center mt-6">
            <button className="custom-submit-btn" onClick={handleSubmit}>Submit Request</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReimbursementRequest;
