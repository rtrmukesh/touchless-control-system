'use client';

import React, { useRef, useEffect, useState, ForwardedRef, forwardRef } from 'react';
import { Camera as CameraIcon, CameraOff, RefreshCw } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { mergeRefs } from '@/lib/utils';

interface CameraProps {
  onStreamReady?: (stream: MediaStream) => void;
  className?: string;
  mirrored?: boolean;
}

const Camera = forwardRef<HTMLVideoElement, CameraProps>(
  ({ onStreamReady, className, mirrored = true }, ref) => {
    const internalVideoRef = useRef<HTMLVideoElement>(null);
    const [error, setError] = useState<string | null>(null);
    const [isActive, setIsActive] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const startCamera = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            facingMode: 'user',
          },
          audio: false, // Privacy first
        });

        if (internalVideoRef.current) {
          internalVideoRef.current.srcObject = stream;
        }

        setIsActive(true);
        onStreamReady?.(stream);
        console.log("Camera started successfully");
      } catch (err: any) {
        console.error('Error accessing camera:', err);
        if (err.name === 'NotAllowedError') {
          setError('Camera permission denied. Please allow camera access.');
        } else if (err.name === 'NotFoundError') {
          setError('No camera device found.');
        } else {
          setError('Failed to start camera: ' + err.message);
        }
      } finally {
        setIsLoading(false);
      }
    };

    const stopCamera = () => {
      if (internalVideoRef.current && internalVideoRef.current.srcObject) {
        const stream = internalVideoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        internalVideoRef.current.srcObject = null;
        setIsActive(false);
      }
    };

    useEffect(() => {
      startCamera();
      return () => {
        stopCamera();
      };
    }, []);

    return (
      <div className={twMerge('relative overflow-hidden rounded-lg bg-black aspect-video', className)}>
        {/* Video Element */}
        <video
          ref={mergeRefs([internalVideoRef, ref])}
          autoPlay
          playsInline
          muted
          className={clsx(
            'w-full h-full object-cover',
            mirrored && 'scale-x-[-1]',
            !isActive && 'opacity-0'
          )}
        />

        {/* Overlay for loading/error/inactive */}
        {(!isActive || isLoading || error) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black/80 z-10 p-4 text-center">
            {error ? (
              <>
                <CameraOff className="w-12 h-12 mb-2 text-red-500" />
                <p className="text-red-400 mb-4">{error}</p>
                <button 
                  onClick={startCamera}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full flex items-center gap-2 transition"
                >
                  <RefreshCw className="w-4 h-4" /> Retry
                </button>
              </>
            ) : isLoading ? (
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 border-4 border-t-blue-500 border-white/20 rounded-full animate-spin mb-2" />
                <p className="text-sm text-gray-400">Initializing camera...</p>
              </div>
            ) : (
                <div className="flex flex-col items-center">
                    <p>Camera inactive</p>
                    <button onClick={startCamera}>Start</button>
                </div>
            )}
          </div>
        )}
        
        {/* Status indicator */}
        <div className="absolute top-2 right-2 flex gap-2">
            {isActive && (
                <div className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs flex items-center gap-1 backdrop-blur-sm border border-green-500/30">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    LIVE
                </div>
            )}
        </div>
      </div>
    );
  }
);

Camera.displayName = 'Camera';

export default Camera;
