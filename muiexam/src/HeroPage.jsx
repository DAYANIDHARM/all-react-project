import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css"; // Make sure you have CSS for navbar and dropdown

const ExamReact = () => {
  const [mainCourses, setMainCourses] = useState([]);
  const [showAdminOptions, setShowAdminOptions] = useState(false);
  const [adminMode, setAdminMode] = useState(null); // "main" or "sub"
  const [mainInput, setMainInput] = useState("");
  const [subInput, setSubInput] = useState("");
  const [selectedMainForSub, setSelectedMainForSub] = useState("");

  const API_TOKEN = "s0z0mXB7lpaabifu";
  const BASE_URL = "https://generateapi.techsnack.online/api";

  // Fetch all Main courses on component mount
  useEffect(() => {
    fetchMainCourses();
  }, []);

  const fetchMainCourses = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/Main`, {
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
        },
      });
      setMainCourses(res.data);
    } catch (error) {
      console.error("Failed to fetch main courses:", error);
      alert("Could not load main courses.");
    }
  };

  const toggleAdminOptions = () => {
    setShowAdminOptions(!showAdminOptions);
    setAdminMode(null);
  };

  // Main course submission
  const handleMainSubmit = async (e) => {
    e.preventDefault();
    if (!mainInput.trim()) {
      return alert("Please enter a Main course name.");
    }

    try {
      await axios.post(
        `${BASE_URL}/Main`,
        { Name: mainInput.trim() },
        {
          headers: {
            Authorization: `Bearer ${API_TOKEN}`,
          },
        }
      );
      alert("Main course created successfully!");
      setMainInput("");
      fetchMainCourses();
    } catch (err) {
      console.error("Error creating Main course:", err);
      alert("Failed to create Main course.");
    }
  };

  // Sub course submission
  const handleSubSubmit = async (e) => {
    e.preventDefault();
    if (!subInput.trim() || !selectedMainForSub) {
      return alert("Please enter Sub course name and select a Main course.");
    }

    try {
      await axios.post(
        `${BASE_URL}/Sub`,
        {
          Name: subInput.trim(), // Sub course name
          main_course: selectedMainForSub, // Link to Main course ID
        },
        {
          headers: {
            Authorization: `Bearer ${API_TOKEN}`,
          },
        }
      );
      alert("Sub course created successfully!");
      setSubInput("");
      setSelectedMainForSub("");
    } catch (err) {
      console.error("Error creating Sub course:", err);
      alert("Failed to create Sub course.");
    }
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <img
            src="https://www.cdmi.in/assets/front/images/creative-logo-blue.svg"
            alt="Logo"
            style={{ width: "100px" }}
          />
        </div>
        <ul className="nav-links">
          <li>Home</li>
          <li className="dropdown">
            Course
            <ul className="dropdown-content">
              {mainCourses.map((course) => (
                <li key={course._id}>{course.Name}</li>
              ))}
            </ul>
          </li>
          <li>Activities</li>
          <li>Blog</li>
          <li>Know Us</li>
          <li>Get In Touch</li>
          <li>Student Zone</li>
        </ul>
        <button onClick={toggleAdminOptions} className="admin-btn">
          Admin
        </button>
      </nav>

      {/* Admin Panel */}
      {showAdminOptions && (
        <div
          style={{
            marginTop: 10,
            border: "1px solid #ccc",
            padding: 10,
            width: 300,
            backgroundColor: "#f9f9f9",
          }}
        >
          <div style={{ marginBottom: 10 }}>
            <button
              onClick={() => setAdminMode("main")}
              style={{ marginRight: 10 }}
            >
              Main
            </button>
            <button onClick={() => setAdminMode("sub")}>Sub</button>
          </div>

          {/* Main Course Form */}
          {adminMode === "main" && (
            <form onSubmit={handleMainSubmit}>
              <label>
                Enter Main Course Name:
                <input
                  type="text"
                  value={mainInput}
                  onChange={(e) => setMainInput(e.target.value)}
                  style={{ marginLeft: 10 }}
                />
              </label>
              <button type="submit" style={{ marginLeft: 10 }}>
                Create Main
              </button>
            </form>
          )}

          {/* Sub Course Form */}
          {adminMode === "sub" && (
            <form onSubmit={handleSubSubmit}>
              <div style={{ marginBottom: 10 }}>
                <label>
                  Sub Course Name:
                  <input
                    type="text"
                    value={subInput}
                    onChange={(e) => setSubInput(e.target.value)}
                    style={{ marginLeft: 10 }}
                  />
                </label>
              </div>
              <div style={{ marginBottom: 10 }}>
                <label>
                  Select Main Course:
                  <select
                    value={selectedMainForSub}
                    onChange={(e) => setSelectedMainForSub(e.target.value)}
                    style={{ marginLeft: 10 }}
                  >
                    <option value="">--Select Main Course--</option>
                    {mainCourses.map((main) => (
                      <option key={main._id} value={main._id}>
                        {main.Name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <button type="submit">Create Sub</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default ExamReact;
