# System Architecture

## Overview
The Touchless Control System is a client-side application built with Next.js that leverages MediaPipe for hand tracking and TensorFlow.js (implicitly used by MediaPipe) for inference.

## Conceptual Architecture

```mermaid
graph TD
    A[Webcam Feed] --> B[Camera Component];
    B --> C[MediaPipe HandLandmarker];
    C --> D[Hand Landmarks (21 points)];
    D --> E[Gesture Logic];
    E --> F[Detected Gesture];
    F --> G[Web Controller];
    G --> H[Browser Actions (Scroll/Click)];
```

## Key Modules

### 1. Camera Module (`/components/Camera.tsx`)
- Manages the video stream using `navigator.mediaDevices.getUserMedia`.
- Handles permissions and error states.
- Exposes `videoRef` or `stream` to other components.

### 2. AI Module (`/lib/handDetection.ts`)
- **Singleton Service**: Ensures the `HandLandmarker` model is loaded only once.
- **Model**: Google MediaPipe Hands (Float16 Lite model).
- **Inference**: Runs on every animation frame when enabled.

### 3. Gesture Recognition (`/lib/gestureLogic.ts`)
- **Input**: Array of 21 3D landmarks.
- **Output**: `Gesture` enum (OPEN_PALM, CLOSED_FIST, etc.).
- **Logic**: Geometric heuristics (e.g., finger extension based on tip-to-wrist distance, pinch distance).

### 4. Control Module (`/lib/webController.ts`)
- **Input**: Gesture and Cursor Position (Index Finger Tip).
- **Virtual Cursor**: A DOM element that overlays the page to visualizes hand position.
- **Actions**:
    - `window.scrollBy` for scrolling.
    - `element.click()` for clicking (simulated via `document.elementFromPoint`).
