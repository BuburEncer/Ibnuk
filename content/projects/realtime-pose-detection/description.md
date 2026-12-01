Web app that detects and classifies body poses live from the camera.

Built as the final project for an Artificial Neural Networks course. The browser streams camera frames over WebRTC, and YOLOv8n-pose finds 17 body keypoints on each frame in a separate inference thread so the stream stays smooth.

From those keypoints the app computes the knee angle, hip angle and torso tilt, then votes on one of four poses: standing, sitting, squatting or lying down. The annotated frame is sent back with the skeleton, keypoints and joint angles drawn on top.

The dashboard shows the detected pose, the angles, the number of people and the FPS, plus statistics for the last five seconds. The sidebar adjusts the confidence threshold and toggles each overlay, and photos can also be uploaded for a single detection.
