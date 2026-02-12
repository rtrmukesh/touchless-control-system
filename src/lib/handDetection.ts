import { FilesetResolver, HandLandmarker } from "@mediapipe/tasks-vision";

export class HandDetectionService {
  private static instance: HandDetectionService;
  private handLandmarker: HandLandmarker | null = null;
  private isInitializing: boolean = false;

  private constructor() {}

  public static getInstance(): HandDetectionService {
    if (!HandDetectionService.instance) {
      HandDetectionService.instance = new HandDetectionService();
    }
    return HandDetectionService.instance;
  }

  public async initialize(): Promise<void> {
    if (this.handLandmarker || this.isInitializing) return;

    this.isInitializing = true;
    console.log("Initializing HandLandmarker...");
    try {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );
      console.log("Vision tasks resolved");

      this.handLandmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
          delegate: "GPU",
        },
        runningMode: "VIDEO",
        numHands: 2,
      });
      console.log("HandLandmarker initialized successfully");
    } catch (error) {
      console.error("Failed to initialize HandLandmarker:", error);
      throw error;
    } finally {
      this.isInitializing = false;
    }
  }

  public detect(video: HTMLVideoElement, timestamp: number) {
    if (!this.handLandmarker) return null;
    return this.handLandmarker.detectForVideo(video, timestamp);
  }
}

export const handDetectionService = HandDetectionService.getInstance();
