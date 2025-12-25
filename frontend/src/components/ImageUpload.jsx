import React, { useState } from 'react';

const ImageUpload = ({ onAnalyze, isLoading }) => {
    const [preview, setPreview] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = () => {
        if (selectedFile) {
            onAnalyze(selectedFile);
        }
    };

    return (
        <div className="upload-container">
            <h2>Upload Skin Image</h2>
            <div className="upload-box">
                {preview ? (
                    <img src={preview} alt="Preview" className="image-preview" />
                ) : (
                    <div className="placeholder">No image selected</div>
                )}
                <input
                    type="file"
                    id="file-upload"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                />
                <label htmlFor="file-upload" className="upload-btn">
                    Choose Image
                </label>
            </div>
            <button
                className="analyze-btn"
                onClick={handleSubmit}
                disabled={!selectedFile || isLoading}
            >
                {isLoading ? 'Analyzing...' : 'Analyze Skin'}
            </button>
        </div>
    );
};

export default ImageUpload;
