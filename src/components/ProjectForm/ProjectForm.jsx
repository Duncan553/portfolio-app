import { useState } from 'react'

const ProjectForm = ({ addProject }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    technologies: '',
    link: ''
  })

  const [showForm, setShowForm] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Convert technologies string to array
    const techArray = formData.technologies.split(',').map(tech => tech.trim())
    
    const newProject = {
      ...formData,
      technologies: techArray
    }
    
    addProject(newProject)
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      image: '',
      technologies: '',
      link: ''
    })
    
    setShowForm(false)
  }

  return (
    <div className="project-form-container">
      <button 
        className="toggle-form-btn"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? '✕ Close' : '+ Add New Project'}
      </button>

      {showForm && (
        <form className="project-form" onSubmit={handleSubmit}>
          <h2>Add New Project</h2>
          
          <input
            type="text"
            name="title"
            placeholder="Project Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Project Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <input
            type="url"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="technologies"
            placeholder="Technologies (comma-separated: React, Node.js, CSS)"
            value={formData.technologies}
            onChange={handleChange}
            required
          />

          <input
            type="url"
            name="link"
            placeholder="Project Link"
            value={formData.link}
            onChange={handleChange}
            required
          />

          <button type="submit" className="submit-btn">Add Project</button>
        </form>
      )}
    </div>
  )
}

export default ProjectForm