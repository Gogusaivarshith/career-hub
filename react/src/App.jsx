import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    projects: ""
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(formData); // Later we'll send this to backend
  }

  return (
    <div className="container">
      <h1>Career Hub Profile</h1>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Bio:</label>
        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          required
        ></textarea>

        <label>Projects:</label>
        <input
          type="text"
          name="projects"
          value={formData.projects}
          onChange={handleChange}
          placeholder="Separate with commas"
        />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default App;
