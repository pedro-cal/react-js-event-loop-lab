import { useState, useLayoutEffect, useEffect, useRef } from 'react';
import { LogPanel, useLogger } from '../components/LogPanel';

/**
 * Case 8: Mixed Layout + Scroll
 * 
 * Real-world scenario: Expandable FAQ section
 * - User clicks "Expand Answer"
 * - Measure new height (useLayoutEffect)
 * - Scroll into view after reflow (useEffect)
 * - Observe timing differences
 * 
 * Key concept: Combining useLayoutEffect (measure) and useEffect (scroll)
 * for smooth UX without visual flicker
 */
export function Case08_MixedLayoutScroll() {
  const { logs, addLog, clearLogs } = useLogger();
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [measuredHeight, setMeasuredHeight] = useState<number>(0);
  const expandedRef = useRef<HTMLDivElement>(null);

  const faqs = [
    { id: 1, question: 'What is useLayoutEffect?', answer: 'useLayoutEffect runs synchronously after all DOM mutations but before the browser paints. It\'s perfect for measuring elements and preventing visual flicker.' },
    { id: 2, question: 'What is useEffect?', answer: 'useEffect runs asynchronously after the browser has painted. It\'s ideal for side effects that don\'t need to block the browser paint, like data fetching or subscriptions.' },
    { id: 3, question: 'When should I use flushSync?', answer: 'Use flushSync sparingly when you need to force React to commit updates immediately, such as when integrating with third-party DOM libraries or forcing focus before the next render.' },
  ];

  useLayoutEffect(() => {
    if (expandedRef.current && expandedId !== null) {
      addLog('2. useLayoutEffect: Measuring expanded section (before paint)', '#ff00ff');
      
      // Measure the element before browser paints
      const height = expandedRef.current.offsetHeight;
      setMeasuredHeight(height);
      addLog(`3. Measured height: ${height}px (still before paint)`, '#00ccff');
    }
  }, [expandedId, addLog]);

  useEffect(() => {
    if (expandedRef.current && expandedId !== null) {
      addLog('4. useEffect: Scrolling into view (after paint)', '#00ff00');
      
      // TODO: Implement scroll logic
      // Scroll the expanded section into view smoothly
      // This happens AFTER the browser has painted the expanded content
      
      // Your code here:
      // expandedRef.current.scrollIntoView({
      //   behavior: 'smooth',
      //   block: 'nearest'
      // });
      // addLog('5. Scrolled into view', '#00ff00');
    }
  }, [expandedId, addLog]);

  const toggleFaq = (id: number) => {
    clearLogs();
    addLog(`1. User clicked FAQ ${id}`, '#00ff00');
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Case 8: Mixed Layout + Scroll</h2>
      <p>
        <strong>Scenario:</strong> FAQ accordion with measurement and auto-scroll
      </p>
      <p>
        <strong>Key Learning:</strong> Combining useLayoutEffect (for measurements before paint)
        and useEffect (for side effects after paint) creates smooth, flicker-free UX.
      </p>

      <div style={{ marginBottom: '12px' }}>
        {faqs.map((faq) => (
          <div
            key={faq.id}
            style={{
              border: '1px solid #ccc',
              borderRadius: '4px',
              marginBottom: '8px',
              overflow: 'hidden'
            }}
          >
            <button
              onClick={() => toggleFaq(faq.id)}
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '16px',
                textAlign: 'left',
                cursor: 'pointer',
                backgroundColor: expandedId === faq.id ? '#007bff' : '#f8f9fa',
                color: expandedId === faq.id ? 'white' : 'black',
                border: 'none',
                fontWeight: 'bold'
              }}
            >
              {faq.question}
            </button>
            {expandedId === faq.id && (
              <div
                ref={expandedRef}
                style={{
                  padding: '12px',
                  backgroundColor: '#e7f3ff',
                  borderTop: '1px solid #ccc'
                }}
              >
                <p>{faq.answer}</p>
                <p style={{ marginTop: '8px', color: '#666', fontSize: '14px' }}>
                  Measured height: {measuredHeight}px
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      <LogPanel logs={logs} />

      <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <strong>Execution Order:</strong>
        <ol>
          <li>User clicks → setState</li>
          <li>React renders expanded content</li>
          <li>useLayoutEffect runs (measure height) - BEFORE paint</li>
          <li>Browser paints the screen</li>
          <li>useEffect runs (scroll into view) - AFTER paint</li>
        </ol>
        <strong>Why this order?</strong>
        <ul>
          <li>Measure in useLayoutEffect to prevent flicker</li>
          <li>Scroll in useEffect because scrolling doesn't need to block paint</li>
          <li>Result: Smooth expansion with no visual jumps</li>
        </ul>
      </div>
    </div>
  );
}

