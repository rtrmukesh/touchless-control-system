import { useEffect, useRef, useState } from 'react';
import { handDetectionService } from '@/lib/handDetection';
import { detectGesture, Gesture } from '@/lib/gestureLogic';

interface HandControlOptions {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  enabled: boolean;
}

export function useHandControl({ videoRef, enabled }: HandControlOptions) {
  const [gesture, setGesture] = useState<Gesture>('UNKNOWN');
  const [landmarks, setLandmarks] = useState<any>(null);
  const [isSystemReady, setIsSystemReady] = useState(false);
  const requestRef = useRef<number | null>(null);
  const shouldAnimateRef = useRef<boolean>(false);
  const lastVideoTime = useRef<number>(-1);

  useEffect(() => {
    const init = async () => {
      console.log("Starting HandControl initialization...");
      await handDetectionService.initialize();
      console.log("HandControl system ready");
      setIsSystemReady(true);
    };
    if (enabled) {
        init();
    }
  }, [enabled]);

  const loop = () => {
    if (!enabled) {
        return;
    }
    
    if (!videoRef.current) {
        requestRef.current = requestAnimationFrame(loop);
        return;
    }
    if (!isSystemReady) {
        requestRef.current = requestAnimationFrame(loop);
        return;
    }

    const video = videoRef.current;
    if (video.currentTime !== lastVideoTime.current && !video.paused && !video.ended) {
      try {
          const results = handDetectionService.detect(video, performance.now());
          
          if (results && results.landmarks.length > 0) {
            const primaryHand = results.landmarks[0];
            const currentGesture = detectGesture(primaryHand as any);
            setGesture(currentGesture);
            setLandmarks(primaryHand);
          } else {
            setGesture('UNKNOWN');
            setLandmarks(null);
          }
      } catch (e) {
          console.error("Detection error:", e);
      }
      
      lastVideoTime.current = video.currentTime;
    }

    if (shouldAnimateRef.current) {
        requestRef.current = requestAnimationFrame(loop);
    }
  };

  useEffect(() => {
    if (enabled) {
      console.log("Effect: Enabling loop");
      shouldAnimateRef.current = true;
      requestRef.current = requestAnimationFrame(loop);
    } else {
        shouldAnimateRef.current = false;
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
    }
    return () => {
      shouldAnimateRef.current = false;
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [enabled, isSystemReady]);

  return { gesture, isSystemReady, landmarks };
}
