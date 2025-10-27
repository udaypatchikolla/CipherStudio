'use client'

import { useState, useEffect } from 'react'
import { Project } from '@/types'
import { ProjectStorage } from '@/lib/storage'

interface ProjectManagerProps {
  currentProject: Project | null
  onProjectLoad: (project: Project) => void
  onNewProject: () => void
}

export function ProjectManager({
  currentProject,
  onProjectLoad,
  onNewProject
}: ProjectManagerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [projects, setProjects] = useState<Project[]>([])
  const [projectName, setProjectName] = useState('')

  useEffect(() => {
    if (isOpen) {
      setProjects(ProjectStorage.getAllProjects())
    }
  }, [isOpen])

  const handleCreateProject = () => {
    if (projectName.trim()) {
      const newProject: Project = {
        id: ProjectStorage.generateId(),
        name: projectName.trim(),
        files: ProjectStorage.createDefaultFiles(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      ProjectStorage.saveProject(newProject)
      onProjectLoad(newProject)
      setProjectName('')
      setIsOpen(false)
    }
  }

  const handleLoadProject = (project: Project) => {
    onProjectLoad(project)
    setIsOpen(false)
  }

  const handleDeleteProject = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      ProjectStorage.deleteProject(id)
      setProjects(ProjectStorage.getAllProjects())
    }
  }

  const handleProjectNameChange = (id: string, newName: string) => {
    const project = ProjectStorage.getProject(id)
    if (project) {
      const updatedProject: Project = {
        ...project,
        name: newName,
        updatedAt: new Date().toISOString()
      }
      ProjectStorage.saveProject(updatedProject)
      setProjects(ProjectStorage.getAllProjects())
    }
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
      >
        Projects
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-50">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold mb-2">Project Management</h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="New project name"
                className="flex-1 px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCreateProject()
                }}
              />
              <button
                onClick={handleCreateProject}
                className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
              >
                Create
              </button>
            </div>
            <button
              onClick={onNewProject}
              className="mt-2 w-full px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
            >
              New Project
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {projects.length === 0 ? (
              <div className="p-4 text-center text-gray-500 text-sm">
                No projects yet
              </div>
            ) : (
              projects.map((project) => (
                <ProjectItem
                  key={project.id}
                  project={project}
                  isActive={currentProject?.id === project.id}
                  onLoad={handleLoadProject}
                  onDelete={handleDeleteProject}
                  onRename={handleProjectNameChange}
                />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

interface ProjectItemProps {
  project: Project
  isActive: boolean
  onLoad: (project: Project) => void
  onDelete: (id: string) => void
  onRename: (id: string, newName: string) => void
}

function ProjectItem({ project, isActive, onLoad, onDelete, onRename }: ProjectItemProps) {
  const [isRenaming, setIsRenaming] = useState(false)
  const [editName, setEditName] = useState(project.name)

  const handleRename = () => {
    if (editName !== project.name && editName.trim()) {
      onRename(project.id, editName.trim())
    }
    setIsRenaming(false)
  }

  return (
    <div
      className={`p-3 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 ${
        isActive ? 'bg-blue-50 dark:bg-blue-900/20' : ''
      }`}
    >
      {isRenaming ? (
        <input
          type="text"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          onBlur={handleRename}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleRename()
            if (e.key === 'Escape') {
              setEditName(project.name)
              setIsRenaming(false)
            }
          }}
          className="w-full px-2 py-1 text-sm border border-blue-500 rounded bg-white dark:bg-gray-800"
          autoFocus
        />
      ) : (
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <button
              onClick={() => onLoad(project)}
              className="text-left w-full hover:text-blue-500"
            >
              <div className="font-medium">{project.name}</div>
              <div className="text-xs text-gray-500">
                {new Date(project.updatedAt).toLocaleDateString()}
              </div>
            </button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setIsRenaming(true)}
              className="text-gray-500 hover:text-blue-500"
              title="Rename"
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(project.id)}
              className="text-gray-500 hover:text-red-500"
              title="Delete"
            >
              🗑️
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

