import { useState } from 'react'
import FileUpload from './components/FileUpload'
import Waveform from './components/Waveform'
import ScoreViewer from './components/ScoreViewer'
import Toolbar from './components/Toolbar'
import { NoteData } from './types'

const SERVER_URL = 'http://localhost:8765'

function generateMockNotes(): NoteData[] {
  const pitches = [60, 62, 64, 65, 67, 69, 71, 72, 60, 62, 64, 65, 67, 69, 71, 72]
  const notes: NoteData[] = []
  let start = 0
  for (let i = 0; i < 16; i++) {
    notes.push({
      pitch: pitches[i % pitches.length],
      start_time: start,
      duration: 0.5,
      velocity: 64
    })
    start += 0.5
  }
  return notes
}

function App() {
  const [file, setFile] = useState<File | null>(null)
  const [notes, setNotes] = useState<NoteData[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState<'staff' | 'number'>('number')

  const handleFileSelect = async (selectedFile: File) => {
    setFile(selectedFile)
    setIsLoading(true)
    setNotes([])

    try {
      const formData = new FormData()
      formData.append('file', selectedFile)

      const response = await fetch(`${SERVER_URL}/transcribe`, {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const data = await response.json()
        setNotes(data.notes)
      } else {
        console.log('使用模拟数据')
        setNotes(generateMockNotes())
      }
    } catch (error) {
      console.log('后端未启动，使用模拟数据')
      setNotes(generateMockNotes())
    } finally {
      setIsLoading(false)
    }
  }

  const handleNotesUpdate = (updatedNotes: NoteData[]) => {
    setNotes(updatedNotes)
  }

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1 style={styles.title}>音韵精灵</h1>
        <p style={styles.subtitle}>智能扒谱 · 音乐识别</p>
      </header>

      <main style={styles.main}>
        {!file ? (
          <FileUpload onFileSelect={handleFileSelect} />
        ) : (
          <>
            <Toolbar
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              notes={notes}
              serverUrl={SERVER_URL}
              onReset={() => {
                setFile(null)
                setNotes([])
              }}
            />
            <Waveform file={file} />
            <ScoreViewer
              notes={notes}
              viewMode={viewMode}
              isLoading={isLoading}
              onNotesUpdate={handleNotesUpdate}
            />
          </>
        )}
      </main>
    </div>
  )
}

const styles = {
  app: {
    display: 'flex',
    flexDirection: 'column' as const,
    minHeight: '100vh',
  },
  header: {
    padding: '24px 32px',
    background: 'rgba(0, 0, 0, 0.3)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
  },
  title: {
    fontSize: '28px',
    fontWeight: 700,
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  subtitle: {
    fontSize: '14px',
    color: '#a1a1aa',
    marginTop: '4px',
  },
  main: {
    flex: 1,
    padding: '24px 32px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
  },
}

export default App
