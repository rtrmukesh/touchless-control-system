# Touchless Website Control System

Control your website using hand gestures powered by MediaPipe and Next.js.

## 🌟 Features

- **Touchless Navigation**: Scroll, click, and zoom without touching the screen.
- **Real-time AI**: Uses MediaPipe Hands for high-performance hand tracking.
- **Privacy First**: All processing happens locally in the browser; no video is sent to servers.
- **Visual Feedback**: Real-time skeleton overlay and gesture status.

## 🚀 fast Setup

1.  **Clone variables**
    ```bash
    git clone <repository-url>
    cd eyecontrol
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Run Development Server**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🖐️ Gesture Guide

| Gesture | Action | Description |
| :--- | :--- | :--- |
| **Open Palm** ✋ | **Scroll Up** | Extend all fingers to scroll up. |
| **Two Fingers** ✌️ | **Scroll Down** | Extend Index & Middle fingers (Victory sign) to scroll down. |
| **Closed Fist** ✊ | **Click** | Close all fingers to simulate a click at the cursor position. |
| **Pinch** 👌 | **Zoom** | Bring Thumb and Index finger close together. |
| **Index Finger** ☝️ | **Move Cursor** | Point with Index finger to move the virtual cursor. |

## 🏗️ System Architecture

- **/components**: React components (`Camera`, `GestureOverlay`, `Layout`).
- **/lib**: Core logic.
    - `handDetection.ts`: Singleton service for MediaPipe.
    - `gestureLogic.ts`: Geometric algorithms to classify hand poses.
    - `webController.ts`: Handles browser side-effects (scroll, click).
- **/hooks**: React hooks.
    - `useHandControl.ts`: Connects video stream to analysis loop.

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **AI**: Google MediaPipe Tasks-Vision
- **Language**: TypeScript

## 📦 Deployment (Vercel)

1.  Push code to GitHub.
2.  Import project into Vercel.
3.  Deploy! (No special environment variables needed for basic usage).
4.  **Important**: Ensure your site is served over **HTTPS** for camera access.

## ⚠️ Troubleshooting

- **Camera not starting?**
    - Ensure you granted browser permissions.
    - Check if another app is using the camera.
- **Gestures not recognized?**
    - Ensure good lighting.
    - Keep your hand within the frame.
    - Distance: 0.5m - 1m from camera is optimal.

## License

MIT
