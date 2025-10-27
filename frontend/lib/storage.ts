import { Project, ProjectFile } from '@/types'

const STORAGE_KEY = 'cipherstudio_projects'
const CURRENT_PROJECT_KEY = 'cipherstudio_current_project'

export class ProjectStorage {
  static saveProject(project: Project): void {
    const projects = this.getAllProjects()
    const existingIndex = projects.findIndex(p => p.id === project.id)
    
    if (existingIndex >= 0) {
      projects[existingIndex] = project
    } else {
      projects.push(project)
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
  }

  static getProject(id: string): Project | null {
    const projects = this.getAllProjects()
    return projects.find(p => p.id === id) || null
  }

  static getAllProjects(): Project[] {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  }

  static deleteProject(id: string): void {
    const projects = this.getAllProjects()
    const filtered = projects.filter(p => p.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
  }

  static setCurrentProjectId(id: string | null): void {
    if (id) {
      localStorage.setItem(CURRENT_PROJECT_KEY, id)
    } else {
      localStorage.removeItem(CURRENT_PROJECT_KEY)
    }
  }

  static getCurrentProjectId(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem(CURRENT_PROJECT_KEY)
  }

  static generateId(): string {
    return `project_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  static createDefaultFiles(): ProjectFile[] {
    return [
      {
        name: 'App.jsx',
        content: `import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>Welcome to CipherStudio!</h1>
      <p>Start editing to see your changes live.</p>
      <button 
        onClick={() => setCount(count + 1)}
        style={{
          padding: '0.5rem 1rem',
          fontSize: '1rem',
          marginTop: '1rem',
          cursor: 'pointer',
          borderRadius: '4px',
          border: 'none',
          backgroundColor: '#0070f3',
          color: 'white'
        }}
      >
        Count: {count}
      </button>
    </div>
  )
}`,
        type: 'file'
      },
      {
        name: 'index.jsx',
        content: `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)`,
        type: 'file'
      },
      {
        name: 'index.html',
        content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CipherStudio App</title>
</head>
<body>
  <div id="root"></div>
</body>
</html>`,
        type: 'file'
      },
      {
        name: 'package.json',
        content: `{
  "name": "my-app",
  "version": "1.0.0",
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  }
}`,
        type: 'file'
      }
    ]
  }
}

