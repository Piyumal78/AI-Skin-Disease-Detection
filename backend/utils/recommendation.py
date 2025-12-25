def get_risk_level(condition, confidence):
    """
    Determine risk level based on condition and confidence score.
    """
    high_risk_conditions = ["Melanoma"]
    
    if condition in high_risk_conditions and confidence > 0.80:
        return "High"
    elif confidence > 0.70:
        return "Moderate"
    else:
        return "Low"
