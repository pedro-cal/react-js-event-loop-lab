import { useState, useLayoutEffect, useRef } from 'react';
import { LogPanel, useLogger } from '../components/LogPanel';

/**
 * Case 3: useLayoutEffect (Pre-Paint)
 * 
 * Real-world scenario: Expanding card with smooth animation
 * - User clicks "Expand"
 * - Measure the new height before browser paints
 * - Apply animation based on measured height
 * - Browser paints with animation
 * 
 * Key concept: useLayoutEffect runs BEFORE browser paint, preventing visual flicker
 */
export function Case03_UseLayoutEffect() {
  const { logs, addLog, clearLogs } = useLogger();
  const [isExpanded, setIsExpanded] = useState(false);
  const [measuredHeight] = useState<number>(0);
  const cardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (cardRef.current) {
      addLog('2. useLayoutEffect runs (before paint)', '#ff00ff');
      
      // TODO: Measure the element height and store it
      // This happens BEFORE the browser paints, so users won't see a flicker
      // Hint: Use getBoundingClientRect() or offsetHeight
      
      // Your code here:
      // const height = cardRef.current.offsetHeight;
      // setMeasuredHeight(height);
      // addLog(`3. Measured height: ${height}px`, '#00ccff');
      
      // TODO: Apply a CSS transition or animation class
      // cardRef.current.style.transition = 'transform 0.3s ease-out';
      // if (isExpanded) {
      //   cardRef.current.style.transform = 'scale(1.05)';
      // } else {
      //   cardRef.current.style.transform = 'scale(1)';
      // }
      
      addLog('4. Animation prepared (still before paint)', '#00ff00');
    }
  }, [isExpanded, addLog]);

  const toggleExpand = () => {
    clearLogs();
    addLog('1. Button clicked - Toggling expand state', '#00ff00');
    setIsExpanded((prev) => !prev);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Case 3: useLayoutEffect (Pre-Paint)</h2>
      <p>
        <strong>Scenario:</strong> Expandable card that measures and animates smoothly
      </p>
      <p>
        <strong>Key Learning:</strong> useLayoutEffect runs synchronously BEFORE browser paint,
        perfect for measurements and animations that prevent visual flicker.
      </p>

      <button
        onClick={toggleExpand}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          backgroundColor: '#6f42c1',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          marginBottom: '12px'
        }}
      >
        {isExpanded ? 'Collapse' : 'Expand'} Card
      </button>

      <div
        ref={cardRef}
        style={{
          border: '2px solid #6f42c1',
          borderRadius: '8px',
          padding: '16px',
          backgroundColor: isExpanded ? '#e7d9ff' : '#f8f9fa',
          transition: 'background-color 0.3s ease',
          marginBottom: '12px'
        }}
      >
        <h3>Card Title</h3>
        <p>This is a card that expands with measured dimensions.</p>
        {isExpanded && (
          <div>
            <p>Additional content appears when expanded.</p>
            <p>Measured height: {measuredHeight}px</p>
            <p>useLayoutEffect ensures smooth animation without flicker.</p>
          </div>
        )}
      </div>

      <LogPanel logs={logs} />

      <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <strong>useLayoutEffect vs useEffect:</strong>
        <ul>
          <li><strong>useLayoutEffect:</strong> Runs before paint (synchronous) - use for measurements/animations</li>
          <li><strong>useEffect:</strong> Runs after paint (asynchronous) - use for side effects like data fetching</li>
        </ul>
      </div>
    </div>
  );
}

