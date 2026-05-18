import { NoteData } from '../types'

interface NumberNotationProps {
  notes: NoteData[]
  onNotesUpdate: (notes: NoteData[]) => void
}

const NUMBER_PITCHES = ['1', '1#', '2', '2#', '3', '4', '4#', '5', '5#', '6', '6#', '7']

function midiToNumber(midi: number): string {
  const pitchClass = midi % 12
  return NUMBER_PITCHES[pitchClass]
}

function getOctaveMark(octave: number): string {
  if (octave > 4) {
    return '·'.repeat(octave - 4)
  } else if (octave < 4) {
    return '·'.repeat(4 - octave)
  }
  return ''
}

export default function NumberNotation({ notes, onNotesUpdate }: NumberNotationProps) {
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
      <h3 style={styles.title}>简谱</h3>
      <div style={styles.staff}>
        <div style={styles.staffHeader}>
          <span style={styles.keySig}>1 = C</span>
        </div>
        
        {measures.map((measure, mIndex) => (
          <div key={mIndex} style={styles.measure}>
            {measure.slice(0, 4).map((note, nIndex) => {
              const number = midiToNumber(note.pitch)
              const octave = Math.floor(note.pitch / 12) - 1
              const octaveMark = getOctaveMark(octave)
              const isHigh = octave > 4
              const isLow = octave < 4

              return (
                <div key={nIndex} style={styles.note}>
                  {isHigh && <div style={styles.octaveHigh}>{octaveMark}</div>}
                  <div style={styles.noteNumber}>{number}</div>
                  {isLow && <div style={styles.octaveLow}>{octaveMark}</div>}
                </div>
              )
            })}
            {mIndex < measures.length - 1 && <div style={styles.barLine} />}
          </div>
        ))}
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
  staff: {
    background: 'white',
    padding: '40px',
    borderRadius: '8px',
  },
  staffHeader: {
    marginBottom: '20px',
    fontFamily: 'Times New Roman, serif',
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#000',
  },
  keySig: {},
  measure: {
    display: 'flex',
    gap: '30px',
    marginBottom: '20px',
    alignItems: 'center',
  },
  note: {
    textAlign: 'center',
    minWidth: '60px',
  },
  noteNumber: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#000',
    fontFamily: 'Times New Roman, serif',
  },
  octaveHigh: {
    fontSize: '12px',
    marginBottom: '-8px',
    letterSpacing: '3px',
  },
  octaveLow: {
    fontSize: '12px',
    marginTop: '-8px',
    letterSpacing: '3px',
  },
  barLine: {
    width: '2px',
    height: '50px',
    backgroundColor: '#000',
    marginLeft: '10px',
  },
}
