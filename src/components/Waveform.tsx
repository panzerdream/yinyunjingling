interface WaveformProps {
  file: File
}

export default function Waveform({ file }: WaveformProps) {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>文件信息</h3>
      </div>
      <div style={styles.fileInfo}>
        <p><strong>文件名：</strong>{file.name}</p>
        <p><strong>文件大小：</strong>{(file.size / 1024).toFixed(2)} KB</p>
        <p><strong>文件类型：</strong>{file.type || '未知'}</p>
      </div>
    </div>
  )
}

const styles = {
  container: {
    background: 'rgba(0, 0, 0, 0.3)',
    borderRadius: '12px',
    padding: '20px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  header: {
    marginBottom: '16px',
  },
  title: {
    fontSize: '16px',
    fontWeight: 600,
    color: '#e4e4e7',
  },
  fileInfo: {
    color: '#a1a1aa',
    lineHeight: 1.8,
  },
}
