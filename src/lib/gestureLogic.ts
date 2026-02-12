export type Gesture = 
  | 'OPEN_PALM' 
  | 'CLOSED_FIST' 
  | 'POINTING' 
  | 'TWO_FINGERS' 
  | 'PINCH' 
  | 'UNKNOWN';

interface Point {
  x: number;
  y: number;
  z: number;
}

export function detectGesture(landmarks: Point[]): Gesture {
  if (!landmarks || landmarks.length < 21) return 'UNKNOWN';

  // Finger tips and bases
  const thumbTip = landmarks[4];
  const indexTip = landmarks[8];
  const middleTip = landmarks[12];
  const ringTip = landmarks[16];
  const pinkyTip = landmarks[20];

  const indexBase = landmarks[5];
  const middleBase = landmarks[9];
  const ringBase = landmarks[13];
  const pinkyBase = landmarks[17];

  // Calculate distances for pinch
  const pinchDistance = Math.hypot(
    thumbTip.x - indexTip.x,
    thumbTip.y - indexTip.y
  );

  // Check if fingers are extended
  const isExtended = (tip: Point, base: Point) => {
    const wrist = landmarks[0];
    const distTip = Math.hypot(tip.x - wrist.x, tip.y - wrist.y);
    const distBase = Math.hypot(base.x - wrist.x, base.y - wrist.y);
    return distTip > distBase + 0.05; 
  };
  
  const isThumbExtended = () => {
      const wrist = landmarks[0];
      const tip = landmarks[4];
      const ip = landmarks[3];
      const distTip = Math.hypot(tip.x - wrist.x, tip.y - wrist.y);
      const distIp = Math.hypot(ip.x - wrist.x, ip.y - wrist.y);
      return distTip > distIp + 0.02;
  }

  const thumbOpen = isThumbExtended();
  const indexOpen = isExtended(indexTip, indexBase);
  const middleOpen = isExtended(middleTip, middleBase);
  const ringOpen = isExtended(ringTip, ringBase);
  const pinkyOpen = isExtended(pinkyTip, pinkyBase);

  // Recognition Logic
  
  if (pinchDistance < 0.05) {
      return 'PINCH';
  }

  // Open Palm: All fingers extended
  if (thumbOpen && indexOpen && middleOpen && ringOpen && pinkyOpen) {
      return 'OPEN_PALM';
  }

  // Closed Fist: All fingers closed
  if (!indexOpen && !middleOpen && !ringOpen && !pinkyOpen) {
      return 'CLOSED_FIST';
  }

  // Two Fingers (Victory/Peace sign): Index and Middle extended, others closed
  if (indexOpen && middleOpen && !ringOpen && !pinkyOpen) {
      return 'TWO_FINGERS';
  }

  // Pointing: Index extended, others closed
  if (indexOpen && !middleOpen && !ringOpen && !pinkyOpen) {
      return 'POINTING';
  }

  return 'UNKNOWN';
}
