import React from 'react';

const Recommendation = ({ risk }) => {
    if (!risk) return null;

    const getRecommendation = (riskLevel) => {
        switch (riskLevel) {
            case 'High':
                return {
                    text: "Seek professional medical attention immediately. Do not rely on self-diagnosis.",
                    color: "error"
                };
            case 'Moderate':
                return {
                    text: "Monitor the symptoms closely. If condition worsens or persists, consult a dermatologist.",
                    color: "warning"
                };
            case 'Low':
                return {
                    text: "Condition appears effectively benign. Maintain good hygiene and observe for changes.",
                    color: "success"
                };
            default:
                return { text: "", color: "" };
        }
    };

    const rec = getRecommendation(risk);

    return (
        <div className={`recommendation-box ${rec.color}`}>
            <h4>Recommendation</h4>
            <p>{rec.text}</p>
        </div>
    );
};

export default Recommendation;
