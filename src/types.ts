export interface NoteData {
  pitch: number
  start_time: number
  duration: number
  velocity: number
  name?: string
  octave?: number
}

export interface ElectronAPI {
  getPythonServerUrl: () => Promise<string>
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI
  }
}
