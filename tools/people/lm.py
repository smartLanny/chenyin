import mediapipe as mp,numpy as np
from paths import WORK
from mediapipe.tasks.python import vision
from mediapipe.tasks.python.core.base_options import BaseOptions
_D=None
def marks(rgb):
    global _D
    if _D is None:_D=vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=BaseOptions(model_asset_path=WORK+'face_landmarker.task'),num_faces=1,min_face_detection_confidence=.2,min_face_presence_confidence=.2))
    r=_D.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=np.ascontiguousarray(rgb)))
    if not r.face_landmarks:return None
    h,w=rgb.shape[:2];return np.array([[p.x*w,p.y*h,p.z*w] for p in r.face_landmarks[0]])
