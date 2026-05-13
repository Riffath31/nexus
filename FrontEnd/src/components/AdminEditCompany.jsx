import React, { useState } from "react";
import "../App.css";

function AdminEditCompany() {

  const [company, setCompany] = useState({
    name: "BuildCore Engineering",
    logo: "https://cdn-icons-png.flaticon.com/512/2942/2942789.png",
    description:
      "Top civil engineering learning and hiring company for students and freshers.",
    location: "Chennai",
    website: "https://buildcore.com",
    roles: "Site Engineer Trainee",
    skills: "AutoCAD, Revit, Surveying, Estimation",
    contact: "hr@buildcore.com",
    status: true,
    hiringCount: 45
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCompany({
      ...company,
      [name]: value
    });
  };

  const toggleStatus = () => {
    setCompany({
      ...company,
      status: !company.status
    });
  };

  const handleUpdate = () => {
    alert("Company Updated Successfully");
  };

  const handleDelete = () => {
    alert("Company Soft Deleted");
  };

  return (
    <div className="container">

      {/* LEFT SIDE FORM */}

      <div className="form-section">

        <div className="title-box">
          <h2>Admin Edit Company</h2>
          <p>Manage civil engineering hiring company details</p>
        </div>

        {/* COMPANY NAME */}

        <div className="input-group">
          <label>Company Name</label>

          <input
            type="text"
            name="name"
            value={company.name}
            onChange={handleChange}
            placeholder="Enter company name"
          />
        </div>

        {/* LOGO */}

        <div className="input-group">
          <label>Company Logo URL</label>

          <input
            type="text"
            name="logo"
            value={company.logo}
            onChange={handleChange}
            placeholder="Paste logo image URL"
          />
        </div>

        {/* DESCRIPTION */}

        <div className="input-group">
          <label>Description</label>

          <textarea
            name="description"
            value={company.description}
            onChange={handleChange}
            placeholder="Enter company description"
          />
        </div>

        {/* LOCATION */}

        <div className="input-group">
          <label>Location</label>

          <input
            type="text"
            name="location"
            value={company.location}
            onChange={handleChange}
            placeholder="Enter company location"
          />
        </div>

        {/* WEBSITE */}

        <div className="input-group">
          <label>Website</label>

          <input
            type="text"
            name="website"
            value={company.website}
            onChange={handleChange}
            placeholder="Enter company website"
          />
        </div>

        {/* ROLES */}

        <div className="input-group">
          <label>Hiring Roles</label>

          <input
            type="text"
            name="roles"
            value={company.roles}
            onChange={handleChange}
            placeholder="Enter hiring roles"
          />
        </div>

        {/* SKILLS */}

        <div className="input-group">
          <label>Skill Tags</label>

          <input
            type="text"
            name="skills"
            value={company.skills}
            onChange={handleChange}
            placeholder="Enter required skills"
          />
        </div>

        {/* CONTACT */}

        <div className="input-group">
          <label>Contact Email</label>

          <input
            type="email"
            name="contact"
            value={company.contact}
            onChange={handleChange}
            placeholder="Enter contact email"
          />
        </div>

        {/* HIRING COUNT */}

        <div className="input-group">
          <label>Hiring Count</label>

          <input
            type="number"
            name="hiringCount"
            value={company.hiringCount}
            onChange={handleChange}
            placeholder="Enter hiring count"
          />
        </div>

        {/* STATUS */}

        <div className="status-box">

          <div>
            <h4>Status</h4>
            <p>
              {company.status
                ? "Currently Hiring"
                : "Not Hiring"}
            </p>
          </div>

          <button
            className={company.status ? "active" : "inactive"}
            onClick={toggleStatus}
          >
            {company.status ? "Active" : "Inactive"}
          </button>

        </div>

        {/* BUTTONS */}

        <div className="btn-group">

          <button className="update-btn" onClick={handleUpdate}>
            Update Company
          </button>

          <button className="delete-btn" onClick={handleDelete}>
            Soft Delete
          </button>

        </div>

      </div>

      {/* RIGHT SIDE PREVIEW CARD */}

      <div className="preview-card">

        <div className="preview-top">

          <img src={company.logo} alt="logo" />

          <div>
            <h3>{company.name}</h3>

            <span className="company-tag">
              Civil Hiring Partner
            </span>
          </div>

        </div>

        <div className="preview-content">

          <p>{company.description}</p>

          <div className="info-box">
            <span>📍 Location</span>
            <p>{company.location}</p>
          </div>

          <div className="info-box">
            <span>🌐 Website</span>
            <p>{company.website}</p>
          </div>

          <div className="info-box">
            <span>💼 Hiring Roles</span>
            <p>{company.roles}</p>
          </div>

          <div className="info-box">
            <span>🛠 Skills</span>
            <p>{company.skills}</p>
          </div>

          <div className="info-box">
            <span>📧 Contact</span>
            <p>{company.contact}</p>
          </div>

          <div className="info-box">
            <span>👨‍💼 Hiring Count</span>
            <p>{company.hiringCount} Candidates</p>
          </div>

          <div className="status-preview">
            {company.status ? "🟢 Active Hiring" : "🔴 Closed Hiring"}
          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminEditCompany;