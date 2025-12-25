import React from 'react';

const ResultDisplay = ({ result }) => {
    if (!result) return null;

    const { condition, confidence, risk } = result;

    // Format confidence to percentage
    const confidencePercent = (confidence * 100).toFixed(1);

    const getRiskColor = (riskLevel) => {
        switch (riskLevel) {
            case 'High': return '#ff4444';
            case 'Moderate': return '#ffbb33';
            case 'Low': return '#00C851';
            default: return '#333';
        }
    };

    return (
        <div className="result-container">
            <h3>Analysis Result</h3>
            <div className="result-card">
                <div className="result-item">
                    <span className="label">Condition:</span>
                    <span className="value">{condition}</span>
                </div>
                <div className="result-item">
                    <span className="label">Confidence:</span>
                    <span className="value">{confidencePercent}%</span>
                </div>
                <div className="result-item">
                    <span className="label">Risk Level:</span>
                    <span className="value" style={{ color: getRiskColor(risk), fontWeight: 'bold' }}>
                        {risk}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default ResultDisplay;
