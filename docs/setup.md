# Setup & Installation Guide

## Prerequisites
- Node.js 18+
- npm or yarn or pnpm
- Webcam

## Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/touchless-control.git
    cd touchless-control
    ```

2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) (or the URL provided in terminal).

## Browser Permissions
The application requires camera access. When prompted by the browser:
- Click **Allow**.
- If denied, check your browser settings (Privacy & Security > Site Settings > Camera) and reset permissions for localhost.

## Build for Production
```bash
npm run build
npm start
```

## Troubleshooting
- **Module not found**: Ensure you are in the correct directory having `src/`.
- **Camera Error**: Ensure no other application (Zoom, Teams) is using the camera.
