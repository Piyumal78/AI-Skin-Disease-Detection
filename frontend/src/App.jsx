import { useState } from 'react'
import './App.css'
import ImageUpload from './components/ImageUpload'
import ResultDisplay from './components/ResultDisplay'
import Recommendation from './components/Recommendation'
import axios from 'axios' // We will assume axios is installed or install it later

function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleAnalyze = async (file) => {
    setLoading(true)
    setError(null)
    setResult(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      // Assuming backend runs on 8000
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Prediction failed')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      console.error(err)
      setError('Failed to analyze image. Ensure backend is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>AI Skin Disease Detection</h1>
        <p>Upload a clear image of the skin condition for analysis</p>
      </header>

      <main className="main-content">
        <ImageUpload onAnalyze={handleAnalyze} isLoading={loading} />

        {error && <div className="error-message">{error}</div>}

        {result && (
          <div className="results-section">
            <ResultDisplay result={result} />
            <Recommendation risk={result.risk} />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>⚠️ Disclaimer: This tool is for educational purposes only and not a substitute for professional medical advice.</p>
      </footer>
    </div>
  )
}

export default App
