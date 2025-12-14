import { useState, useRef } from 'react'
import './index.css'

function App() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const fileInputRef = useRef(null)

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile) {
      setFile(selectedFile)
      setPreview(URL.createObjectURL(selectedFile))
      setResult(null)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const selectedFile = e.dataTransfer.files[0]
    if (selectedFile) {
      setFile(selectedFile)
      setPreview(URL.createObjectURL(selectedFile))
      setResult(null)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const analyzeImage = async () => {
    if (!file) return

    setLoading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        body: formData,
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error('Error:', error)
      alert("Failed to analyze image. Make sure the backend server is running on port 8000.")
    } finally {
      setLoading(false)
    }
  }

  const isAI = result?.label?.toLowerCase().includes('artificial') || result?.label?.toLowerCase().includes('fake') || result?.label?.toLowerCase().includes('ai');

  return (
    <div className="container">
      <div>
        <h1>AI Detective</h1>
        <p className="subtitle">Is it Real or is it AI? Let's find out.</p>
      </div>

      <div className="upload-card">
        {!preview ? (
          <div
            className="drop-zone"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current.click()}
          >
            <div className="icon-upload">☁️</div>
            <p>Drag & drop an image here, or click to select</p>
            <input
              type="file"
              hidden
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
            />
          </div>
        ) : (
          <div className="preview-container">
            <img src={preview} alt="Preview" className="preview-image" />
            <button
              className="btn"
              style={{ marginTop: '1rem', background: 'rgba(255,255,255,0.1)', width: '100%' }}
              onClick={() => {
                setFile(null)
                setPreview(null)
                setResult(null)
              }}
            >
              Choose Different Image
            </button>
          </div>
        )}

        {file && !result && (
          <button className="btn" onClick={analyzeImage} disabled={loading}>
            {loading ? <><span className="loader"></span> Analyzing...</> : 'Analyze Image'}
          </button>
        )}

        {result && (
          <div className="result-section">
            <div className="result-title">Detection Result</div>
            <div className={`result-value ${isAI ? 'result-ai' : 'result-real'}`}>
              {isAI ? 'AI GENERATED' : 'REAL IMAGE'}
            </div>

            <div className="confidence-bar">
              <div
                className="confidence-fill"
                style={{
                  width: `${result.score * 100}%`,
                  background: isAI ? 'var(--secondary)' : 'var(--success)'
                }}
              ></div>
            </div>
            <div className="confidence-text">
              {(result.score * 100).toFixed(2)}% Confidence
            </div>
            <div style={{ marginTop: '10px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Detected as: {result.label}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
