import { NoteData } from '../types'
import StaffNotation from './StaffNotation'
import NumberNotation from './NumberNotation'

interface ScoreViewerProps {
  notes: NoteData[]
  viewMode: 'staff' | 'number'
  isLoading: boolean
  onNotesUpdate: (notes: NoteData[]) => void
}

export default function ScoreViewer({
  notes,
  viewMode,
  isLoading,
  onNotesUpdate,
}: ScoreViewerProps) {
  if (isLoading) {
    return (
      <div style={styles.container} id="score-container">
        <div style={styles.loading}>
          <div style={styles.spinner}></div>
          <p style={styles.loadingText}>正在识别音乐...</p>
        </div>
      </div>
    )
  }

  if (notes.length === 0) {
    return (
      <div style={styles.container} id="score-container">
        <div style={styles.empty}>
          <p>暂无音符数据</p>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.container} id="score-container">
      {viewMode === 'staff' ? (
        <StaffNotation notes={notes} onNotesUpdate={onNotesUpdate} />
      ) : (
        <NumberNotation notes={notes} onNotesUpdate={onNotesUpdate} />
      )}
    </div>
  )
}

const styles = {
  container: {
    flex: 1,
    background: 'rgba(0, 0, 0, 0.3)',
    borderRadius: '12px',
    padding: '24px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    overflow: 'auto' as const,
  },
  loading: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    height: '300px',
    gap: '16px',
  },
  spinner: {
    width: '48px',
    height: '48px',
    border: '4px solid rgba(102, 126, 234, 0.2)',
    borderTop: '4px solid #667eea',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    fontSize: '16px',
    color: '#a1a1aa',
  },
  empty: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '300px',
    color: '#71717a',
  },
}
