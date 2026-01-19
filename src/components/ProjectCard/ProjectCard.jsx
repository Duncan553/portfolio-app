import React, { useState } from 'react'

const ProjectCard = ({ project }) => {
  const [imageError, setImageError] = useState(false)
  
  const handleImageError = () => {
    setImageError(true)
  }
  
  return (
    <div className="project-card">
      {imageError ? (
        <div className="project-image-placeholder">
          <div className="placeholder-content">
            <span style={{ fontSize: '3rem' }}>🎨</span>
            <p style={{ marginTop: '1rem', color: '#94a3b8' }}>Project Image</p>
          </div>
        </div>
      ) : (
        <img 
          src={project.image} 
          alt={project.title} 
          className="project-image"
          onError={handleImageError}
        />
      )}
      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="technologies">
          {project.technologies.map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
        </div>
        <a 
          href={project.link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="project-link"
        >
          View Project →
        </a>
      </div>
    </div>
  )
}

export default ProjectCard