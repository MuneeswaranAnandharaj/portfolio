import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { FiAward, FiCheckCircle, FiExternalLink, FiGithub, FiLayers, FiMaximize2 } from 'react-icons/fi'
import { FaRobot, FaCar, FaGem, FaCameraRetro, FaClinicMedical, FaTruck } from 'react-icons/fa'
import { projectCategories, projectsData } from '../data/portfolioData'
import ProjectModal from './ProjectModal'
import Tilt3DCard from './Tilt3DCard'

const projectIconMap = {
  'petition-ai': FaRobot,
  'car-rental': FaCar,
  'beauty-studio': FaGem,
  'wedding-studio': FaCameraRetro,
  'skin-clinic': FaClinicMedical,
  'karkuvel-logistics': FaTruck,
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="projects-section" ref={ref}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header-wrap text-center">
          <span className="section-pill">Featured Work</span>
          <h2 className="section-heading">
            Production Systems & <span className="gradient-text">Applied Engineering</span>
          </h2>
          <p className="section-subtitle">
            Explore live GitHub web applications, full-stack platforms, and peer-reviewed AI research.
          </p>
        </div>

        {/* Project Category Filters */}
        <div className="projects-filter-tabs">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              className={`filter-tab-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div
                  layoutId="projectFilterPill"
                  className="filter-pill-active"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-cards-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const Icon = projectIconMap[project.id] || FaRobot

              return (
                <Tilt3DCard
                  as="article"
                  key={project.id}
                  className="project-card-premium"
                  maxTilt={5.5}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.38, delay: Math.min(idx, 3) * 0.06 }}
                >
                  {/* Glowing corner gradient */}
                  <div
                    className="project-corner-glow"
                    style={{
                      background: `radial-gradient(circle at top right, ${project.accentColor}33, transparent 70%)`,
                    }}
                  />

                  {/* Header Row */}
                  <div className="project-top-row tilt-depth-sm">
                    <div className="project-icon-box tilt-depth-md" style={{ borderColor: `${project.accentColor}44` }}>
                      <Icon style={{ color: project.accentColor }} />
                    </div>

                    <div className="project-badges-row">
                      <span className={`project-badge ${project.badgeType}`}>
                        {project.badge}
                      </span>
                    </div>
                  </div>

                  {/* Academic paper banner */}
                  {project.publication && (
                    <div className="project-pub-banner">
                      <FiAward className="pub-badge-icon" />
                      <span>{project.publication}</span>
                    </div>
                  )}

                  {/* Title & Tagline */}
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-tagline-text">{project.tagline}</p>
                  <p className="project-body-desc">{project.description}</p>

                  {/* Highlight Features */}
                  <div className="project-features-list">
                    {project.features.slice(0, 3).map((feat, fIdx) => (
                      <div key={fIdx} className="feature-line">
                        <FiCheckCircle className="feat-check" style={{ color: project.accentColor }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack chips */}
                  <div className="project-stack-wrap">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="project-footer-actions" style={{ flexWrap: 'wrap' }}>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                        title="Open Live Site"
                      >
                        <FiExternalLink /> Live Demo
                      </a>
                    )}

                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => setSelectedProject(project)}
                    >
                      <FiMaximize2 /> Architecture
                    </button>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                      title="View GitHub Repository"
                    >
                      <FiGithub /> GitHub
                    </a>
                  </div>
                </Tilt3DCard>
              )
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* In-depth Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
