import { useState } from 'react'
import './App.css'
import Header from './components/Header/Header'
import ProjectForm from './components/ProjectForm/ProjectForm'
import SearchBar from './components/SearchBar/SearchBar'
import ProjectList from './components/ProjectList/ProjectList'

function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "E-commerce Platform",
      description: "A full-stack online shopping platform with cart and payment integration",
      image: "https://picsum.photos/800/600?random=1",
      technologies: ["React", "Node.js", "MongoDB"],
      link: "https://example.com"
    },
    {
      id: 2,
      title: "Weather App",
      description: "Real-time weather application with location-based forecasts",
      image: "https://picsum.photos/800/600?random=2",
      technologies: ["React", "Weather API"],
      link: "https://example.com"
    },
    {
      id: 3,
      title: "Task Management System",
      description: "Collaborative project management tool with real-time updates",
      image: "https://picsum.photos/800/600?random=3",
      technologies: ["React", "Firebase", "Material-UI"],
      link: "https://example.com"
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')

  const addProject = (newProject) => {
    const projectWithId = {
      ...newProject,
      id: Date.now()
    }
    setProjects([...projects, projectWithId])
  }

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <div className="app">
      <Header />
      <main className="container">
        <ProjectForm addProject={addProject} />
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <ProjectList projects={filteredProjects} />
      </main>
    </div>
  )
}

export default App