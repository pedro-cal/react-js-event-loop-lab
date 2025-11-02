import { useState, useRef } from 'react';
import { LogPanel, useLogger } from '../components/LogPanel';

/**
 * Case 5: requestAnimationFrame
 * 
 * Real-world scenario: Smooth box animation after layout
 * - User clicks "Animate"
 * - Calculate target position
 * - Use requestAnimationFrame for smooth 60fps animation
 * - Compare performance with setTimeout
 * 
 * Key concept: requestAnimationFrame syncs with browser refresh rate (typically 60fps)
 * providing smoother animations than setTimeout
 */
export function Case05_RequestAnimationFrame() {
  const { logs, addLog, clearLogs } = useLogger();
  const [position, setPosition] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const animationIdRef = useRef<number | undefined>(undefined);

  const animateWithRAF = () => {
    clearLogs();
    addLog('1. Starting animation with requestAnimationFrame', '#00ff00');
    
    let start = 0;
    const duration = 1000; // 1 second
    const targetPosition = 300;

    const animate: FrameRequestCallback = (timestamp: number) => {
      if (start === 0) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuad = (t: number) => t * (2 - t);
      const currentPosition = targetPosition * easeOutQuad(progress);
      
      setPosition(currentPosition);
      
      if (progress < 1) {
        animationIdRef.current = requestAnimationFrame(animate);
      } else {
        addLog('3. Animation complete (60fps smooth)', '#00ff00');
      }
    };

    animationIdRef.current = requestAnimationFrame(animate);
    addLog('2. Animation frames scheduled', '#00ccff');
  };

  const animateWithSetTimeout = () => {
    clearLogs();
    addLog('1. Starting animation with setTimeout', '#ffff00');
    
    // TODO: Implement animation using setTimeout
    // Uncomment these when implementing:
    // let start = Date.now();
    // const duration = 1000;
    // const targetPosition = 300;
    // Compare the smoothness with requestAnimationFrame
    // Hint: Use setTimeout with ~16ms delay (60fps = 16.67ms per frame)
    
    // Your code here:
    // const animate = () => {
    //   const elapsed = Date.now() - start;
    //   const progress = Math.min(elapsed / duration, 1);
    //   const easeOutQuad = (t: number) => t * (2 - t);
    //   const currentPosition = targetPosition * easeOutQuad(progress);
    //   
    //   setPosition(currentPosition);
    //   
    //   if (progress < 1) {
    //     setTimeout(animate, 16);
    //   } else {
    //     addLog('3. Animation complete (setTimeout, may be janky)', '#ff9900');
    //   }
    // };
    // 
    // animate();

    addLog('2. setTimeout animation scheduled (notice any jank?)', '#ff9900');
  };

  const reset = () => {
    if (animationIdRef.current) {
      cancelAnimationFrame(animationIdRef.current);
    }
    setPosition(0);
    clearLogs();
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Case 5: requestAnimationFrame</h2>
      <p>
        <strong>Scenario:</strong> Smooth box animation synced with browser refresh rate
      </p>
      <p>
        <strong>Key Learning:</strong> requestAnimationFrame provides smoother animations
        than setTimeout by syncing with the browser's repaint cycle (~60fps).
      </p>

      <div style={{ marginBottom: '12px' }}>
        <button
          onClick={animateWithRAF}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            marginRight: '8px'
          }}
        >
          Animate with RAF
        </button>

        <button
          onClick={animateWithSetTimeout}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            backgroundColor: '#ffc107',
            color: '#000',
            border: 'none',
            borderRadius: '4px',
            marginRight: '8px'
          }}
        >
          Animate with setTimeout
        </button>

        <button
          onClick={reset}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Reset
        </button>
      </div>

      <div style={{ position: 'relative', height: '100px', backgroundColor: '#f0f0f0', marginBottom: '12px', border: '1px solid #ccc' }}>
        <div
          ref={boxRef}
          style={{
            position: 'absolute',
            left: `${position}px`,
            top: '25px',
            width: '50px',
            height: '50px',
            backgroundColor: '#007bff',
            borderRadius: '4px'
          }}
        />
      </div>

      <LogPanel logs={logs} />

      <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <strong>requestAnimationFrame vs setTimeout:</strong>
        <ul>
          <li><strong>RAF:</strong> Syncs with browser refresh rate (60fps), pauses when tab is inactive</li>
          <li><strong>setTimeout:</strong> Not synced with refresh, may cause jank, runs in background</li>
          <li><strong>Use RAF for:</strong> Animations, visual updates, game loops</li>
          <li><strong>Use setTimeout for:</strong> Delayed logic, debouncing, non-visual tasks</li>
        </ul>
      </div>
    </div>
  );
}

