import axios from "axios";
import React, { useEffect, useState } from "react";
import './App.css'; // Make sure your CSS is included (or add below)

const API_TOKEN = "s0z0mXB7lpaabifu";

const ExamReact = () => {
  const [mainCourses, setMainCourses] = useState([]);
  const [subCourses, setSubCourses] = useState([]);
  const [showAdminOptions, setShowAdminOptions] = useState(false);
  const [adminMode, setAdminMode] = useState(null); // "main" or "sub"
  const [mainInput, setMainInput] = useState("");
  const [subInput, setSubInput] = useState("");
  const [selectedMainForSub, setSelectedMainForSub] = useState("");
  const [showCourseContent, setShowCourseContent] = useState(false);

  // Fetch all courses on mount
  useEffect(() => {
    fetchAllCourses();
  }, []);

  const axiosConfig = {
    headers: {
      Authorization: `s0z0mXB7lpaabifu`,
    },
  };

  // Fetch main courses
  const fetchMainCourses = () => {
    return axios
      .get("https://generateapi.techsnack.online/api/main", axiosConfig)
      .then((res) => setMainCourses(res.data))
      .catch((err) => console.error("Failed to fetch main courses:", err));
  };

  // Fetch sub courses
  const fetchSubCourses = () => {
    return axios
      .get("https://generateapi.techsnack.online/api/sub", axiosConfig)
      .then((res) => setSubCourses(res.data))
      .catch((err) => console.error("Failed to fetch sub courses:", err));
  };

  const fetchAllCourses = () => {
    fetchMainCourses();
    fetchSubCourses();
  };

  // Create new main course
  const handleMainSubmit = async (e) => {
    e.preventDefault();
    if (!mainInput.trim()) return alert("Please enter Main course name");

    try {
      await axios.post(
        "https://generateapi.techsnack.online/api/main",
        { Name: mainInput.trim() },
        axiosConfig
      );
      setMainInput("");
      alert("Main course created successfully!");
      fetchAllCourses();
    } catch (err) {
      console.error("Error creating main course:", err);
      alert("Failed to create Main course");
    }
  };

  // Create new sub course
  const handleSubSubmit = async (e) => {
    e.preventDefault();
    if (!subInput.trim() || !selectedMainForSub) {
      return alert("Please enter all Sub course details");
    }

    try {
      await axios.post(
        "https://generateapi.techsnack.online/api/sub",
        {
          Name: subInput.trim(),
          main_course: selectedMainForSub,
        },
        axiosConfig
      );
      setSubInput("");
      setSelectedMainForSub("");
      alert("Sub course created successfully!");
      fetchAllCourses();
    } catch (err) {
      console.error("Error creating sub course:", err);
      alert("Failed to create Sub course");
    }
  };

  // Delete main course and all sub courses under it (optional: you can delete just main here)
  const handleDeleteMain = async (id) => {
    if (!window.confirm("Are you sure you want to delete this Main course?")) return;

    try {
      await axios.delete(`https://generateapi.techsnack.online/api/main/${id}`, axiosConfig);
      alert("Main course deleted!");
      fetchAllCourses();
    } catch (err) {
      console.error("Failed to delete main course:", err);
      alert("Failed to delete main course");
    }
  };

  // Delete sub course
  const handleDeleteSub = async (id) => {
    if (!window.confirm("Are you sure you want to delete this Sub course?")) return;

    try {
      await axios.delete(`https://generateapi.techsnack.online/api/sub/${id}`, axiosConfig);
      alert("Sub course deleted!");
      fetchAllCourses();
    } catch (err) {
      console.error("Failed to delete sub course:", err);
      alert("Failed to delete sub course");
    }
  };

  // Optional: update main or sub (not implemented UI, but could add patch handlers here)

  const toggleAdminOptions = () => {
    setShowAdminOptions(!showAdminOptions);
    setAdminMode(null);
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
          <li
            className="dropdown"
            onClick={() => setShowCourseContent(!showCourseContent)}
            style={{ cursor: "pointer" }}
          >
            Course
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

      {/* Show full Course tab content */}
      {showCourseContent && (
        <div style={{ padding: 20, backgroundColor: "#f0f0f0" }}>
          {mainCourses.length === 0 && <p>No courses available.</p>}
          {mainCourses.map((main) => (
            <div key={main._id} style={{ marginBottom: 20, borderBottom: "1px solid #ccc", paddingBottom: 10 }}>
              <h3 style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                {main.Name}
                <button
                  onClick={() => handleDeleteMain(main._id)}
                  style={{
                    backgroundColor: "red",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    cursor: "pointer",
                    borderRadius: 3,
                    fontSize: 12,
                  }}
                  title="Delete Main Course"
                >
                  Delete
                </button>
              </h3>
              <ul>
                {subCourses
                  .filter((sub) => sub.main_course === main._id)
                  .map((sub) => (
                    <li key={sub._id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      {sub.Name}
                      <button
                        onClick={() => handleDeleteSub(sub._id)}
                        style={{
                          backgroundColor: "red",
                          color: "white",
                          border: "none",
                          padding: "2px 8px",
                          cursor: "pointer",
                          borderRadius: 3,
                          fontSize: 12,
                        }}
                        title="Delete Sub Course"
                      >
                        Delete
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Admin Dropdown */}
      {showAdminOptions && (
        <div
          style={{
            marginTop: 10,
            border: "1px solid #ccc",
            padding: 10,
            width: 320,
            backgroundColor: "#f9f9f9",
            borderRadius: 6,
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <button onClick={() => setAdminMode("main")} style={{ marginRight: 10 }}>
            Main
          </button>
          <button onClick={() => setAdminMode("sub")}>Sub</button>

          {adminMode === "main" && (
            <form onSubmit={handleMainSubmit} style={{ marginTop: 15 }}>
              <label>
                Enter Main Course Name:
                <input
                  type="text"
                  value={mainInput}
                  onChange={(e) => setMainInput(e.target.value)}
                  style={{ marginLeft: 10, padding: "5px", width: "60%" }}
                />
              </label>
              <button type="submit" style={{ marginLeft: 10, padding: "6px 12px" }}>
                Create Main
              </button>
            </form>
          )}

          {adminMode === "sub" && (
            <form onSubmit={handleSubSubmit} style={{ marginTop: 15 }}>
              <div style={{ marginBottom: 10 }}>
                <label>
                  Sub Course Name:
                  <input
                    type="text"
                    value={subInput}
                    onChange={(e) => setSubInput(e.target.value)}
                    style={{ marginLeft: 10, padding: "5px", width: "55%" }}
                  />
                </label>
              </div>
              <div style={{ marginBottom: 10 }}>
                <label>
                  Select Main Course:
                  <select
                    value={selectedMainForSub}
                    onChange={(e) => setSelectedMainForSub(e.target.value)}
                    style={{ marginLeft: 10, padding: "5px", width: "60%" }}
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
              <button type="submit" style={{ padding: "6px 12px" }}>
                Create Sub
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default ExamReact;
