import { useState, useCallback } from 'react'

interface FileUploadProps {
  onFileSelect: (file: File) => void
}

export default function FileUpload({ onFileSelect }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      onFileSelect(files[0])
    }
  }, [onFileSelect])

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      onFileSelect(files[0])
    }
  }, [onFileSelect])

  return (
    <div style={styles.container}>
      <div
        style={{
          ...styles.uploadArea,
          ...(isDragging ? styles.uploadAreaDragging : {}),
        }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div style={styles.icon}>🎵</div>
        <h2 style={styles.title}>拖拽文件到这里</h2>
        <p style={styles.subtitle}>或者点击选择文件</p>
        <p style={styles.formats}>支持 MP3、WAV、MP4、WebM 格式</p>
        <input
          type="file"
          accept="audio/*,video/*"
          style={styles.input}
          onChange={handleFileChange}
          id="file-input"
        />
        <label htmlFor="file-input" style={styles.button}>
          选择文件
        </label>
      </div>
    </div>
  )
}

const styles = {
  container: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadArea: {
    width: '100%',
    maxWidth: '600px',
    padding: '60px 40px',
    border: '2px dashed rgba(102, 126, 234, 0.5)',
    borderRadius: '16px',
    textAlign: 'center' as const,
    background: 'rgba(102, 126, 234, 0.05)',
    transition: 'all 0.3s ease',
  },
  uploadAreaDragging: {
    borderColor: '#667eea',
    background: 'rgba(102, 126, 234, 0.15)',
    transform: 'scale(1.02)',
  },
  icon: {
    fontSize: '64px',
    marginBottom: '20px',
  },
  title: {
    fontSize: '24px',
    fontWeight: 600,
    marginBottom: '8px',
    color: '#e4e4e7',
  },
  subtitle: {
    fontSize: '14px',
    color: '#a1a1aa',
    marginBottom: '8px',
  },
  formats: {
    fontSize: '12px',
    color: '#71717a',
    marginBottom: '24px',
  },
  input: {
    display: 'none',
  },
  button: {
    display: 'inline-block',
    padding: '12px 32px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 500,
    fontSize: '16px',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
}
