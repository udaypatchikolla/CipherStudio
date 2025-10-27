export interface ProjectFile {
  name: string
  content: string
  type: 'file'
}

export interface ProjectFolder {
  name: string
  type: 'folder'
  children: ProjectNode[]
}

export type ProjectNode = ProjectFile | ProjectFolder

export interface Project {
  id: string
  name: string
  files: ProjectFile[]
  createdAt: string
  updatedAt: string
}

export interface ProjectStorage {
  projects: Project[]
}

