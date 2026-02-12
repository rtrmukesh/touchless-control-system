'use client';

import { useHandControl } from '@/hooks/useHandControl';
import { WebController } from '@/lib/webController';
import React, { useEffect, useRef } from 'react';

interface GestureOverlayProps {
    videoRef: React.RefObject<HTMLVideoElement | null>;
    enabled: boolean;
}

export default function GestureOverlay({ videoRef, enabled }: GestureOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { gesture, landmarks, isSystemReady } = useHandControl({ videoRef, enabled });
  const controllerRef = useRef<WebController | null>(null);

  useEffect(() => {
      if (!controllerRef.current) {
          controllerRef.current = new WebController();
      }
  }, []);

  useEffect(() => {
      const ctx = canvasRef.current?.getContext('2d');
      if (!ctx || !canvasRef.current || !enabled) return;

      const canvas = canvasRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Match canvas size to video size if possible, or window
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

  const HAND_CONNECTIONS = [
        [0, 1], [1, 2], [2, 3], [3, 4], // Thumb
        [0, 5], [5, 6], [6, 7], [7, 8], // Index
        [5, 9], [9, 10], [10, 11], [11, 12], // Middle
        [9, 13], [13, 14], [14, 15], [15, 16], // Ring
        [13, 17], [0, 17], [17, 18], [18, 19], [19, 20] // Pinky
      ];

      if (landmarks) {
        const canvas = canvasRef.current;
        ctx.strokeStyle = '#00FF00';
        ctx.lineWidth = 1;

        ctx.beginPath();
        for (const [start, end] of HAND_CONNECTIONS) {
            const startPoint = landmarks[start];
            const endPoint = landmarks[end];

            if (startPoint && endPoint) {
                const x1 = (1 - startPoint.x) * canvas.width; 
                const y1 = startPoint.y * canvas.height;
                const x2 = (1 - endPoint.x) * canvas.width; 
                const y2 = endPoint.y * canvas.height;

                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
            }
        }
        ctx.stroke();

        // Draw landmarks
        ctx.fillStyle = '#00FF00';
        for (const landmark of landmarks) {
            const x = landmark.x * canvas.width;
            const y = landmark.y * canvas.height;
            
            // Mirror x
            const mirroredX = canvas.width - x;

            ctx.beginPath();
            ctx.arc(mirroredX, y, 2, 0, 2 * Math.PI); 
            ctx.fill();
        }
      }

      if (controllerRef.current) {
          if (landmarks && landmarks.length > 0) {
            // Use index finger tip (8) for cursor
            const indexTip = landmarks[8];
            controllerRef.current.updateCursor(indexTip.x, indexTip.y);
          }
          controllerRef.current.handleGesture(gesture);
      }

  }, [landmarks, gesture, enabled]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
        <canvas ref={canvasRef} className="w-full h-full" />
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full backdrop-blur">
            Gesture: <span className="font-bold text-yellow-400">{gesture}</span>
            {!isSystemReady && <span className="ml-2 text-gray-400">(Loading AI...)</span>}
        </div>
    </div>
  );
}
