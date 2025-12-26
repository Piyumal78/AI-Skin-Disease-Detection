import React from 'react'

const ResultDisplay = ({ result }) => {
    if (!result) return null

    const { condition, confidence, risk } = result
    const confidencePercent = (confidence * 100).toFixed(1)

    const getRiskClass = (riskLevel) => {
        switch (riskLevel) {
            case 'High':
                return 'pill danger'
            case 'Moderate':
                return 'pill warn'
            case 'Low':
                return 'pill safe'
            default:
                return 'pill'
        }
    }

    return (
        <div className="result-container">
            <p className="eyebrow">Step 2</p>
            <h3>Analysis Result</h3>
            <div className="result-card">
                <div className="result-item">
                    <span className="label">Condition</span>
                    <span className="value highlight">{condition}</span>
                </div>
                <div className="result-item">
                    <span className="label">Confidence</span>
                    <span className="value">{confidencePercent}%</span>
                </div>
                <div className="result-item">
                    <span className="label">Risk Level</span>
                    <span className={getRiskClass(risk)}>{risk}</span>
                </div>
            </div>
        </div>
    )
}

export default ResultDisplay
