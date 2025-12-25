from PIL import Image
import numpy as np

def preprocess_image(image: Image.Image):
    """
    Resize and normalize image for model input.
    """
    image = image.resize((224, 224))
    # Convert to numpy array and normalize if needed for real model
    # image_array = np.array(image) / 255.0
    # return np.expand_dims(image_array, axis=0)
    return image
