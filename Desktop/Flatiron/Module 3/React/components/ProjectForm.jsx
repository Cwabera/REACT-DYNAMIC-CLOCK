import { useState } from "react";

const ProjectForm = ({ addProject }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addProject({
      id: Date.now(),
      title,
      description
    });

    setTitle("");
    setDescription("");
  };

  return (
    <div className="card">
      <h2>Add Project</h2>

      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default ProjectForm;
