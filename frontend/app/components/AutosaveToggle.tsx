'use client'

interface AutosaveToggleProps {
  autosave: boolean
  setAutosave: (value: boolean) => void
}

export function AutosaveToggle({ autosave, setAutosave }: AutosaveToggleProps) {
  return (
    <button
      onClick={() => setAutosave(!autosave)}
      className={`px-4 py-2 rounded-lg transition-colors ${
        autosave
          ? 'bg-green-500 text-white hover:bg-green-600'
          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
      }`}
      title={autosave ? 'Autosave: ON' : 'Autosave: OFF'}
    >
      {autosave ? '✓' : '✗'} Autosave
    </button>
  )
}

