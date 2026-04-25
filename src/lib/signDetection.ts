import { HandLandmarkerResult } from '@mediapipe/tasks-vision';
import type { SignType } from '../data/signLevels';

// Helper: 2D Euclidean distance
const dist = (p1: any, p2: any) => Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));

export type SignMatchState = 'no-hand' | 'wrong-sign' | 'correct-sign';

function matchesTargetSign(fingers: {
  isIndexUp: boolean;
  isMiddleUp: boolean;
  isRingUp: boolean;
  isPinkyUp: boolean;
  isThumbUp: boolean;
}, targetSign: SignType): boolean {
  const { isIndexUp, isMiddleUp, isRingUp, isPinkyUp, isThumbUp } = fingers;

  switch (targetSign) {
    case 'one': return isIndexUp && !isMiddleUp && !isRingUp && !isPinkyUp;
    case 'peace': return isIndexUp && isMiddleUp && !isRingUp && !isPinkyUp;
    case 'water': return isIndexUp && isMiddleUp && isRingUp && !isPinkyUp;
    case 'highfive': return isIndexUp && isMiddleUp && isRingUp && isPinkyUp && isThumbUp;
    case 'rock': return !isIndexUp && !isMiddleUp && !isRingUp && !isPinkyUp && !isThumbUp;
    case 'ice': return !isIndexUp && !isMiddleUp && !isRingUp && isPinkyUp;
    case 'love': return isIndexUp && !isMiddleUp && !isRingUp && isPinkyUp && isThumbUp;
    case 'fox': return !isIndexUp && isMiddleUp && isRingUp && isPinkyUp;
    case 'spider': return isIndexUp && isMiddleUp && !isRingUp && isPinkyUp;
    case 'super': return !isIndexUp && !isMiddleUp && !isRingUp && !isPinkyUp && isThumbUp;
    default: return false;
  }
}

export function getSignMatchState(results: HandLandmarkerResult | null, targetSign: SignType): SignMatchState {
  if (!results || !results.landmarks || results.landmarks.length === 0) {
    return 'no-hand';
  }

  for (const landmarks of results.landmarks) {
    const wrist = landmarks[0];
    const fingers = {
      // A finger is "UP" if its tip is further from the wrist than its middle knuckle (PIP).
      isIndexUp: dist(wrist, landmarks[8]) > dist(wrist, landmarks[6]),
      isMiddleUp: dist(wrist, landmarks[12]) > dist(wrist, landmarks[10]),
      isRingUp: dist(wrist, landmarks[16]) > dist(wrist, landmarks[14]),
      isPinkyUp: dist(wrist, landmarks[20]) > dist(wrist, landmarks[18]),
      // Thumb: Is tip further from wrist than the MCP joint?
      isThumbUp: dist(wrist, landmarks[4]) > dist(wrist, landmarks[2]),
    };

    if (matchesTargetSign(fingers, targetSign)) {
      return 'correct-sign';
    }
  }

  return 'wrong-sign';
}

export function detectSign(results: HandLandmarkerResult | null, targetSign: SignType): boolean {
  return getSignMatchState(results, targetSign) === 'correct-sign';
}

export function getHandCenter(results: HandLandmarkerResult | null): { x: number, y: number } | null {
  if (!results || !results.landmarks || results.landmarks.length === 0) return null;
  const landmarks = results.landmarks[0];
  return { x: landmarks[9].x, y: landmarks[9].y };
}
