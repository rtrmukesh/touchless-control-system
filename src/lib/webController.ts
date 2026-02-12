import { Gesture } from '@/lib/gestureLogic';

interface ControlConfig {
  sensitivity: number;
}

export class WebController {
  private config: ControlConfig;
  private cursor: HTMLDivElement | null = null;
  private lastClickTime: number = 0;

  constructor(config: ControlConfig = { sensitivity: 1.0 }) {
    this.config = config;
    if (typeof window !== 'undefined') {
      this.initCursor();
    }
  }

  private initCursor() {
    this.cursor = document.createElement('div');
    this.cursor.id = 'virtual-cursor';
    this.cursor.style.position = 'fixed';
    this.cursor.style.width = '20px';
    this.cursor.style.height = '20px';
    this.cursor.style.borderRadius = '50%';
    this.cursor.style.backgroundColor = 'rgba(255, 0, 0, 0.5)';
    this.cursor.style.border = '2px solid white';
    this.cursor.style.pointerEvents = 'none'; // Don't block clicks from real mouse
    this.cursor.style.zIndex = '9999';
    this.cursor.style.transition = 'transform 0.1s ease-out';
    this.cursor.style.transform = 'translate(-50%, -50%)';
    this.cursor.style.display = 'none'; // Hidden by default
    document.body.appendChild(this.cursor);
  }

  public updateCursor(x: number, y: number) {
    if (!this.cursor) return;
    // x, y are normalized [0, 1]
    const screenX = window.innerWidth * (1 - x); // Mirror x
    const screenY = window.innerHeight * y;
    
    this.cursor.style.left = `${screenX}px`;
    this.cursor.style.top = `${screenY}px`;
    this.cursor.style.display = 'block';
  }

  public handleGesture(gesture: Gesture) {
      switch (gesture) {
          case 'OPEN_PALM':
              this.scrollUp();
              break;
          case 'TWO_FINGERS': 
              this.scrollDown();
              break;
          case 'CLOSED_FIST':
              this.click();
              break;
          case 'PINCH':
              this.zoomIn(); 
              break;
          case 'POINTING':
               // Just move cursor, no action
               break;
      }
  }
  
  private scrollUp() {
      window.scrollBy({ top: -10 * this.config.sensitivity, behavior: 'auto' });
  }

  private scrollDown() {
      window.scrollBy({ top: 10 * this.config.sensitivity, behavior: 'auto' });
  }

  private click() {
      const now = Date.now();
      if (now - this.lastClickTime > 1000) { // Debounce click
          if (this.cursor) {
              const rect = this.cursor.getBoundingClientRect();
              const element = document.elementFromPoint(rect.left, rect.top);
              if (element && element instanceof HTMLElement) {
                  element.click();
                  this.showClickAnimation(rect.left, rect.top);
                  this.lastClickTime = now;
              }
          }
      }
  }

  private zoomIn() {
    console.log('Zoom gesture detected');
  }

  private showClickAnimation(x: number, y: number) {
      const ripple = document.createElement('div');
      ripple.style.position = 'fixed';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.width = '20px';
      ripple.style.height = '20px';
      ripple.style.borderRadius = '50%';
      ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
      ripple.style.transform = 'translate(-50%, -50%) scale(0)';
      ripple.style.animation = 'ripple 0.5s linear';
      ripple.style.zIndex = '10000';
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
      
      // Add style if not exists
      if (!document.getElementById('ripple-style')) {
          const style = document.createElement('style');
          style.id = 'ripple-style';
          style.innerHTML = `
            @keyframes ripple {
                to { transform: translate(-50%, -50%) scale(4); opacity: 0; }
            }
          `;
          document.head.appendChild(style);
      }
  }
}
