import { NoteData } from '../types'

interface StaffNotationProps {
  notes: NoteData[]
  onNotesUpdate: (notes: NoteData[]) => void
}

const PITCH_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

function midiToName(midi: number): string {
  const pitchClass = midi % 12
  const octave = Math.floor(midi / 12) - 1
  return `${PITCH_NAMES[pitchClass]}${octave}`
}

function getStaffPosition(midi: number): {
  y: number
  hasLedgerLine: boolean
  noteOnLine: boolean
} {
  const trebleGTop = 71
  const halfStepsFromTop = trebleGTop - midi
  const staffPosition = halfStepsFromTop
  const y = 40 + staffPosition * 5
  
  return {
    y,
    hasLedgerLine: staffPosition < -2 || staffPosition > 8,
    noteOnLine: staffPosition % 2 === 0
  }
}

export default function StaffNotation({ notes, onNotesUpdate }: StaffNotationProps) {
  const notesPerMeasure = 4
  const measures: NoteData[][] = []
  let currentMeasure: NoteData[] = []

  for (const note of notes) {
    currentMeasure.push(note)
    if (currentMeasure.length >= notesPerMeasure) {
      measures.push(currentMeasure)
      currentMeasure = []
    }
  }
  if (currentMeasure.length > 0) {
    measures.push(currentMeasure)
  }

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>五线谱</h3>
      <div style={styles.staffContainer}>
        <div style={styles.staffInfo}>
          <span style={styles.clefSymbol}>𝄞</span>
          <span style={styles.timeSigText}>4/4</span>
        </div>
        
        <div style={styles.staffArea}>
          <div style={styles.staff}>
            {[0, 1, 2, 3, 4].map(i => (
              <div key={i} style={{ ...styles.staffLine, top: `${40 + i * 10}px` }} />
            ))}
          </div>
          
          <div style={styles.notesArea}>
            {measures.map((measure, mIndex) => (
              <div key={mIndex} style={styles.measure}>
                {measure.slice(0, 4).map((note, nIndex) => {
                  const pos = getStaffPosition(note.pitch)
                  return (
                    <div key={nIndex} style={styles.noteContainer}>
                      <svg style={styles.noteSvg} viewBox="0 0 40 120">
                        {pos.hasLedgerLine && (
                          <line
                            x1="10"
                            y1={pos.y}
                            x2="30"
                            y2={pos.y}
                            stroke="#000"
                            strokeWidth="1"
                          />
                        )}
                        <ellipse
                          cx="20"
                          cy={pos.y}
                          rx="7"
                          ry="5"
                          fill="#667eea"
                          transform={`rotate(-20 20 ${pos.y})`}
                        />
                        <line
                          x1="27"
                          y1={pos.y - (pos.y < 60 ? 0 : 25)}
                          x2="27"
                          y2={pos.y + (pos.y < 60 ? 35 : 0)}
                          stroke="#667eea"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>
                  )
                })}
                {mIndex < measures.length - 1 && <div style={styles.barLine} />}
              </div>
            ))}
          </div>
        </div>
        
        <div style={styles.legend}>
          <span style={styles.legendItem}>音符：</span>
          {notes.slice(0, 8).map((note, i) => (
            <span key={i} style={styles.legendNote}>{midiToName(note.pitch)}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    width: '100%',
  },
  title: {
    fontSize: '18px',
    fontWeight: 600,
    marginBottom: '16px',
    color: '#e4e4e7',
  },
  staffContainer: {
    background: 'white',
    padding: '40px',
    borderRadius: '8px',
  },
  staffInfo: {
    marginBottom: '20px',
    fontFamily: 'Times New Roman, serif',
    fontSize: '24px',
    color: '#000',
  },
  clefSymbol: {
    fontSize: '48px',
    marginRight: '20px',
  },
  timeSigText: {
    fontSize: '24px',
    fontWeight: 'bold',
  },
  staffArea: {
    position: 'relative',
    minHeight: '140px',
  },
  staff: {
    position: 'relative',
    height: '120px',
  },
  staffLine: {
    position: 'absolute',
    width: '100%',
    height: '1px',
    backgroundColor: '#000',
  },
  notesArea: {
    position: 'absolute',
    top: '0',
    left: '80px',
    right: '0',
    height: '100%',
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '20px',
  },
  measure: {
    display: 'flex',
    gap: '30px',
    alignItems: 'center',
  },
  noteContainer: {
    position: 'relative',
    minWidth: '40px',
  },
  noteSvg: {
    width: '40px',
    height: '120px',
  },
  barLine: {
    width: '2px',
    height: '50px',
    backgroundColor: '#000',
    margin: '0 20px',
  },
  legend: {
    marginTop: '30px',
    paddingTop: '20px',
    borderTop: '1px solid #ddd',
    fontSize: '14px',
    color: '#666',
  },
  legendItem: {
    marginRight: '10px',
  },
  legendNote: {
    marginRight: '15px',
    color: '#667eea',
    fontWeight: 'bold',
  },
}
