'use client'

import { useState, useEffect } from 'react'
import { SandpackProvider, SandpackLayout, SandpackCodeEditor, SandpackPreview } from '@codesandbox/sandpack-react'
import { FileExplorer } from './FileExplorer'
import { ProjectManager } from './ProjectManager'
import { ThemeToggle } from './ThemeToggle'
import { AutosaveToggle } from './AutosaveToggle'
import { Project, ProjectFile } from '@/types'
import { ProjectStorage } from '@/lib/storage'

export default function CipherStudio() {
  const [currentProject, setCurrentProject] = useState<Project | null>(null)
  const [files, setFiles] = useState<Record<string, string>>({})
  const [activeFile, setActiveFile] = useState<string>('App.jsx')
  const [isLoaded, setIsLoaded] = useState(false)
  const [autosave, setAutosave] = useState(true)
  const [isModified, setIsModified] = useState(false)

  // Load project on mount
  useEffect(() => {
    const loadProject = () => {
      const currentProjectId = ProjectStorage.getCurrentProjectId()
      
      if (currentProjectId) {
        const project = ProjectStorage.getProject(currentProjectId)
        if (project) {
          setCurrentProject(project)
          const fileMap: Record<string, string> = {}
          project.files.forEach(file => {
            fileMap[`/${file.name}`] = file.content
          })
          setFiles(fileMap)
          setActiveFile(project.files[0]?.name || 'App.jsx')
        } else {
          createNewProject()
        }
      } else {
        createNewProject()
      }
      setIsLoaded(true)
    }

    loadProject()
  }, [])

  // Autosave functionality
  useEffect(() => {
    if (!isLoaded || !autosave || !currentProject || !isModified) return

    const timer = setTimeout(() => {
      const project: Project = {
        ...currentProject,
        files: Object.entries(files).map(([path, content]) => ({
          name: path.slice(1),
          content,
          type: 'file' as const
        })),
        updatedAt: new Date().toISOString()
      }
      ProjectStorage.saveProject(project)
      setCurrentProject(project)
      setIsModified(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [files, autosave, currentProject, isLoaded, isModified])

  const createNewProject = () => {
    const newProject: Project = {
      id: ProjectStorage.generateId(),
      name: 'New Project',
      files: ProjectStorage.createDefaultFiles(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    const fileMap: Record<string, string> = {}
    newProject.files.forEach(file => {
      fileMap[`/${file.name}`] = file.content
    })
    
    setCurrentProject(newProject)
    setFiles(fileMap)
    ProjectStorage.saveProject(newProject)
    ProjectStorage.setCurrentProjectId(newProject.id)
  }

  const handleFileContentChange = (filePath: string, newContent: string) => {
    setFiles(prev => ({
      ...prev,
      [filePath]: newContent
    }))
    setIsModified(true)
  }

  const handleFileAdd = (fileName: string, content: string = '') => {
    const filePath = `/${fileName}`
    if (!files[filePath]) {
      const newFiles = { ...files, [filePath]: content }
      setFiles(newFiles)
      
      if (currentProject) {
        const updatedProject: Project = {
          ...currentProject,
          files: [
            ...currentProject.files,
            { name: fileName, content, type: 'file' }
          ],
          updatedAt: new Date().toISOString()
        }
        ProjectStorage.saveProject(updatedProject)
        setCurrentProject(updatedProject)
        setIsModified(false)
      }
    }
  }

  const handleFileDelete = (fileName: string) => {
    const filePath = `/${fileName}`
    const newFiles = { ...files }
    delete newFiles[filePath]
    setFiles(newFiles)
    
    if (currentProject) {
      const updatedProject: Project = {
        ...currentProject,
        files: currentProject.files.filter(f => f.name !== fileName),
        updatedAt: new Date().toISOString()
      }
      ProjectStorage.saveProject(updatedProject)
      setCurrentProject(updatedProject)
      setIsModified(false)
    }
    
    if (activeFile === fileName && currentProject?.files.length) {
      const remainingFiles = currentProject.files.filter(f => f.name !== fileName)
      if (remainingFiles.length > 0) {
        setActiveFile(remainingFiles[0].name)
      }
    }
  }

  const handleFileRename = (oldName: string, newName: string) => {
    const oldPath = `/${oldName}`
    const newPath = `/${newName}`
    
    if (files[oldPath] && !files[newPath]) {
      const newFiles = { ...files }
      newFiles[newPath] = files[oldPath]
      delete newFiles[oldPath]
      setFiles(newFiles)
      
      if (activeFile === oldName) {
        setActiveFile(newName)
      }
      
      if (currentProject) {
        const updatedProject: Project = {
          ...currentProject,
          files: currentProject.files.map(f =>
            f.name === oldName ? { ...f, name: newName } : f
          ),
          updatedAt: new Date().toISOString()
        }
        ProjectStorage.saveProject(updatedProject)
        setCurrentProject(updatedProject)
        setIsModified(false)
      }
    }
  }

  const handleProjectLoad = (project: Project) => {
    const fileMap: Record<string, string> = {}
    project.files.forEach(file => {
      fileMap[`/${file.name}`] = file.content
    })
    setCurrentProject(project)
    setFiles(fileMap)
    setActiveFile(project.files[0]?.name || 'App.jsx')
    ProjectStorage.setCurrentProjectId(project.id)
    setIsModified(false)
  }

  const handleSave = () => {
    if (currentProject) {
      const project: Project = {
        ...currentProject,
        files: Object.entries(files).map(([path, content]) => ({
          name: path.slice(1),
          content,
          type: 'file' as const
        })),
        updatedAt: new Date().toISOString()
      }
      ProjectStorage.saveProject(project)
      setCurrentProject(project)
      setIsModified(false)
    }
  }

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl">Loading CipherStudio...</div>
      </div>
    )
  }

  return (
    <SandpackProvider
      template="react"
      files={files}
    >
      <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        {/* Header */}
        <header className="flex items-center justify-between px-2 sm:px-4 py-3 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 sm:gap-4">
            <h1 className="text-lg sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
              CipherStudio
            </h1>
            {currentProject && (
              <span className="hidden sm:inline text-sm text-gray-600 dark:text-gray-400">
                {currentProject.name}
              </span>
            )}
            {isModified && (
              <span className="text-xs text-orange-500">●</span>
            )}
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={handleSave}
              className="px-2 sm:px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm sm:text-base"
            >
              Save
            </button>
            <ProjectManager
              currentProject={currentProject}
              onProjectLoad={handleProjectLoad}
              onNewProject={createNewProject}
            />
            <AutosaveToggle autosave={autosave} setAutosave={setAutosave} />
            <ThemeToggle />
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* File Explorer */}
          <aside className="w-full md:w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
            <FileExplorer
              files={Object.keys(files).map(path => path.slice(1))}
              activeFile={activeFile}
              onFileSelect={setActiveFile}
              onFileAdd={handleFileAdd}
              onFileDelete={handleFileDelete}
              onFileRename={handleFileRename}
            />
          </aside>

          {/* Editor and Preview */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <SandpackLayout className="flex-1 flex-col md:flex-row">
              <SandpackCodeEditor className="flex-1 min-h-[300px] md:min-h-0" />
              <SandpackPreview className="flex-1 min-h-[300px] md:min-h-0" />
            </SandpackLayout>
          </div>
        </div>
      </div>
    </SandpackProvider>
  )
}

