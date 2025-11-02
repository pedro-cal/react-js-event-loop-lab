import { useState } from 'react';
import { LogPanel, useLogger } from '../components/LogPanel';

/**
 * Case 1: Microtask vs Macrotask
 * 
 * Real-world scenario: API call with loading spinner
 * - User clicks "Submit"
 * - Show loading state immediately
 * - API call (Promise) resolves
 * - setTimeout updates UI feedback
 * 
 * Key concept: Promises (microtasks) execute before setTimeout (macrotasks)
 * even if setTimeout has 0ms delay.
 */
export function Case01_MicrotaskVsMacrotask() {
  const { logs, addLog, clearLogs } = useLogger();
  const [isLoading, setIsLoading] = useState(false);

  const simulateApiSubmit = () => {
    clearLogs();
    setIsLoading(true);
    
    addLog('1. User clicked submit button', '#00ff00');
    
    // Macrotask: scheduled in the task queue
    setTimeout(() => {
      addLog('4. setTimeout (macrotask) - Update UI feedback', '#ff9900');
      setIsLoading(false);
    }, 0);

    // Microtask: scheduled in the microtask queue
    Promise.resolve().then(() => {
      addLog('3. Promise.then (microtask) - API response received', '#00ccff');
    });

    addLog('2. Synchronous code - Show loading spinner', '#00ff00');

    // TODO: Add another Promise that simulates a validation check
    // It should log between step 3 and step 4
    // Hint: Microtasks execute in order before any macrotask
    
    // Your code here:
    // Promise.resolve().then(() => {
    //   addLog('3.5. Promise.then (microtask) - Validation complete', '#00ccff');
    // });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Case 1: Microtask vs Macrotask</h2>
      <p>
        <strong>Scenario:</strong> Form submission with API call and UI feedback
      </p>
      <p>
        <strong>Key Learning:</strong> Microtasks (Promises) always execute before
        macrotasks (setTimeout) in the same event loop tick.
      </p>

      <button
        onClick={simulateApiSubmit}
        disabled={isLoading}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: isLoading ? 'not-allowed' : 'pointer',
          backgroundColor: isLoading ? '#666' : '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px'
        }}
      >
        {isLoading ? 'Submitting...' : 'Submit Form'}
      </button>

      <LogPanel logs={logs} />

      <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <strong>Expected Order:</strong>
        <ol>
          <li>Synchronous code executes first</li>
          <li>All microtasks (Promises) execute</li>
          <li>Macrotasks (setTimeout) execute last</li>
        </ol>
      </div>
    </div>
  );
}

