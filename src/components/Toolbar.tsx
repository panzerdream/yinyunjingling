import html2canvas from 'html2canvas'
import { NoteData } from '../types'

interface ToolbarProps {
  viewMode: 'staff' | 'number'
  onViewModeChange: (mode: 'staff' | 'number') => void
  notes: NoteData[]
  serverUrl: string
  onReset: () => void
}

export default function Toolbar({
  viewMode,
  onViewModeChange,
  notes,
  serverUrl,
  onReset,
}: ToolbarProps) {
  const handleExportImage = async () => {
    const element = document.getElementById('score-container')
    if (!element) return

    const canvas = await html2canvas(element, {
      backgroundColor: '#1a1a2e',
    })
    const link = document.createElement('a')
    link.download = 'sheet-music.png'
    link.href = canvas.toDataURL()
    link.click()
  }

  const handleExportMidi = async () => {
    try {
      const response = await fetch(`${serverUrl}/export-midi`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes }),
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.download = 'sheet-music.mid'
        link.href = url
        link.click()
        URL.revokeObjectURL(url)
      }
    } catch (error) {
      console.error('Error exporting MIDI:', error)
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.group}>
        <span style={styles.label}>视图：</span>
        <button
          style={{
            ...styles.button,
            ...(viewMode === 'staff' ? styles.buttonActive : {}),
          }}
          onClick={() => onViewModeChange('staff')}
        >
          五线谱
        </button>
        <button
          style={{
            ...styles.button,
            ...(viewMode === 'number' ? styles.buttonActive : {}),
          }}
          onClick={() => onViewModeChange('number')}
        >
          简谱
        </button>
      </div>

      <div style={styles.group}>
        <button style={styles.exportButton} onClick={handleExportImage}>
          📷 导出图片
        </button>
        <button style={styles.exportButton} onClick={handleExportMidi}>
          🎵 导出 MIDI
        </button>
        <button style={styles.resetButton} onClick={onReset}>
          ↺ 重新上传
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'rgba(0, 0, 0, 0.3)',
    borderRadius: '12px',
    padding: '16px 20px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  group: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  label: {
    fontSize: '14px',
    color: '#a1a1aa',
  },
  button: {
    padding: '8px 16px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '6px',
    color: '#e4e4e7',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'all 0.2s ease',
  },
  buttonActive: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    border: '1px solid transparent',
  },
  exportButton: {
    padding: '8px 16px',
    background: 'rgba(102, 126, 234, 0.2)',
    border: '1px solid rgba(102, 126, 234, 0.5)',
    borderRadius: '6px',
    color: '#667eea',
    cursor: 'pointer',
    fontSize: '14px',
  },
  resetButton: {
    padding: '8px 16px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '6px',
    color: '#e4e4e7',
    cursor: 'pointer',
    fontSize: '14px',
  },
}
