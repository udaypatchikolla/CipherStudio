'use client'

import { useState } from 'react'

interface FileExplorerProps {
  files: string[]
  activeFile: string
  onFileSelect: (fileName: string) => void
  onFileAdd: (fileName: string) => void
  onFileDelete: (fileName: string) => void
  onFileRename: (oldName: string, newName: string) => void
}

export function FileExplorer({
  files,
  activeFile,
  onFileSelect,
  onFileAdd,
  onFileDelete,
  onFileRename
}: FileExplorerProps) {
  const [renamingFile, setRenamingFile] = useState<string | null>(null)
  const [newFileName, setNewFileName] = useState('')
  const [showAddFile, setShowAddFile] = useState(false)
  const [newFileInput, setNewFileInput] = useState('')

  const handleRename = (oldName: string) => {
    setRenamingFile(oldName)
    setNewFileName(oldName)
  }

  const confirmRename = () => {
    if (renamingFile && newFileName && newFileName !== renamingFile) {
      onFileRename(renamingFile, newFileName)
    }
    setRenamingFile(null)
    setNewFileName('')
  }

  const cancelRename = () => {
    setRenamingFile(null)
    setNewFileName('')
  }

  const handleAddFile = () => {
    if (newFileInput.trim()) {
      onFileAdd(newFileInput.trim())
      setNewFileInput('')
      setShowAddFile(false)
    }
  }

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase()
    switch (ext) {
      case 'jsx':
      case 'js':
        return '📄'
      case 'json':
        return '📋'
      case 'html':
        return '🌐'
      case 'css':
        return '🎨'
      case 'tsx':
      case 'ts':
        return '📘'
      default:
        return '📄'
    }
  }

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          Files
        </h2>
        <button
          onClick={() => setShowAddFile(!showAddFile)}
          className="text-blue-500 hover:text-blue-600 text-lg font-bold"
          title="Add new file"
        >
          +
        </button>
      </div>

      {showAddFile && (
        <div className="mb-2 flex gap-2">
          <input
            type="text"
            value={newFileInput}
            onChange={(e) => setNewFileInput(e.target.value)}
            placeholder="filename.ext"
            className="flex-1 px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddFile()
              if (e.key === 'Escape') setShowAddFile(false)
            }}
            autoFocus
          />
          <button
            onClick={handleAddFile}
            className="px-2 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
          >
            Add
          </button>
        </div>
      )}

      <div className="space-y-1">
        {files.map((file) => (
          <div
            key={file}
            className={`flex items-center group px-2 py-1 rounded ${
              activeFile === file
                ? 'bg-blue-100 dark:bg-blue-900'
                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {renamingFile === file ? (
              <input
                type="text"
                value={newFileName}
                onChange={(e) => setNewFileName(e.target.value)}
                onBlur={confirmRename}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') confirmRename()
                  if (e.key === 'Escape') cancelRename()
                }}
                className="flex-1 px-1 text-sm border border-blue-500 rounded bg-white dark:bg-gray-800"
                autoFocus
              />
            ) : (
              <>
                <button
                  onClick={() => onFileSelect(file)}
                  className="flex-1 text-left text-sm flex items-center gap-2"
                >
                  <span>{getFileIcon(file)}</span>
                  <span className="truncate">{file}</span>
                </button>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100">
                  <button
                    onClick={() => handleRename(file)}
                    className="text-gray-500 hover:text-blue-500"
                    title="Rename"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => onFileDelete(file)}
                    className="text-gray-500 hover:text-red-500"
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

