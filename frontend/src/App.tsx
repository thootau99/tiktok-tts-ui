import React, { useState } from 'react'

function base64ToUint8Array(base64: string) {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export default function App() {
  const [session, setSession] = useState('session-1')
  const [text, setText] = useState('こんにちは')
  const [speaker, setSpeaker] = useState('speakerA')
  const [message, setMessage] = useState('')

  async function handleDownload() {
    setMessage('Requesting...')
    try {
      const resp = await fetch('http://localhost:50053/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tiktokSessionId: session, text, speaker })
      })
      const json = await resp.json()
      if (!resp.ok) {
        setMessage('Error: ' + JSON.stringify(json))
        return
      }
      const b64 = json.fileChunkBase64
      const bytes = base64ToUint8Array(b64)
      const blob = new Blob([bytes], { type: 'application/octet-stream' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'out.bin'
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      setMessage('Downloaded out.bin (' + bytes.length + ' bytes)')
    } catch (e) {
      setMessage('Fetch error: ' + String(e))
    }
  }

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>TikTok gRPC -{'>'} REST demo</h1>
      <div style={{ marginBottom: 8 }}>
        <label>Session: <input value={session} onChange={e => setSession(e.target.value)} /></label>
      </div>
      <div style={{ marginBottom: 8 }}>
        <label>Text: <input value={text} onChange={e => setText(e.target.value)} /></label>
      </div>
      <div style={{ marginBottom: 8 }}>
        <label>Speaker: <input value={speaker} onChange={e => setSpeaker(e.target.value)} /></label>
      </div>
      <div style={{ marginBottom: 8 }}>
        <button onClick={handleDownload}>Download</button>
      </div>
      <div>{message}</div>
    </div>
  )
}
