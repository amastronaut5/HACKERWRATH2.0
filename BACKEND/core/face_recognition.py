from typing import List, Dict, Any, Optional
import numpy as np

try:
    import face_recognition
    HAS_FACE_REC = True
except ImportError:
    HAS_FACE_REC = False

# Global dictionary to store known faces
_known_faces: Dict[str, np.ndarray] = {}
_face_encoding_cache: Dict[str, List[np.ndarray]] = {}

def detect_faces(image_path: str) -> List[Dict[str, Any]]:
    """
    Detects faces in an image and returns list of face encodings.
    Returns list of {encoding, location: [top, right, bottom, left]}
    """
    if not HAS_FACE_REC:
        return []
    
    try:
        import face_recognition
        from PIL import Image
        
        # Load image
        image = face_recognition.load_image_file(image_path)
        
        # Find face locations
        face_locations = face_recognition.face_locations(image)
        
        # Get face encodings
        face_encodings = face_recognition.face_encodings(image, face_locations)
        
        faces = []
        for encoding, location in zip(face_encodings, face_locations):
            top, right, bottom, left = location
            faces.append({
                "encoding": encoding.tolist(),  # Convert numpy array to list for JSON
                "location": [top, right, bottom, left]
            })
        
        return faces
    except Exception as e:
        print(f"Error detecting faces in {image_path}: {e}")
        return []

def identify_person(encoding: np.ndarray, threshold: float = 0.6) -> Optional[str]:
    """
    Identifies a person from face encoding by comparing with known faces.
    Returns person ID or None if not recognized.
    """
    if not HAS_FACE_REC or len(_known_faces) == 0:
        return None
    
    try:
        import face_recognition
        
        encoding_array = np.array(encoding) if not isinstance(encoding, np.ndarray) else encoding
        
        # Compare with known faces
        for person_id, known_encoding in _known_faces.items():
            distance = face_recognition.face_distance([known_encoding], encoding_array)[0]
            if distance < threshold:
                return person_id
        
        return None
    except Exception as e:
        print(f"Error identifying person: {e}")
        return None

def register_person(person_id: str, encoding: np.ndarray):
    """Register a person with their face encoding."""
    _known_faces[person_id] = np.array(encoding)

def extract_and_identify_faces(image_path: str) -> List[Dict[str, Any]]:
    """
    Detects faces and attempts to identify them.
    Returns list of {person_id, location, confidence}
    """
    if not HAS_FACE_REC:
        return []
    
    faces = detect_faces(image_path)
    
    identified = []
    for face in faces:
        encoding = np.array(face["encoding"])
        person_id = identify_person(encoding)
        
        if person_id:
            try:
                import face_recognition
                distance = face_recognition.face_distance(
                    [_known_faces[person_id]], 
                    encoding
                )[0]
                identified.append({
                    "person_id": person_id,
                    "location": face["location"],
                    "confidence": 1.0 - distance
                })
            except Exception as e:
                print(f"Error calculating confidence: {e}")
                identified.append({
                    "person_id": person_id,
                    "location": face["location"],
                    "confidence": 0.8
                })
        else:
            # Assign new person ID if not recognized
            new_person_id = f"person_{len(_known_faces) + 1}"
            register_person(new_person_id, encoding)
            identified.append({
                "person_id": new_person_id,
                "location": face["location"],
                "confidence": 0.5  # New person, lower confidence
            })
    
    return identified

def get_all_persons() -> List[str]:
    """Get list of all known person IDs."""
    return list(_known_faces.keys())
