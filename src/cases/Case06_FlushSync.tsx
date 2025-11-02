import { useState, useRef } from 'react';
// import { flushSync } from 'react-dom'; // Uncomment when implementing TODO
import { LogPanel, useLogger } from '../components/LogPanel';

/**
 * Case 6: flushSync
 * 
 * Real-world scenario: Modal with auto-focus
 * - User clicks "Open Modal"
 * - Force React to commit modal to DOM immediately
 * - Focus input inside modal without setTimeout
 * 
 * Key concept: flushSync forces synchronous DOM updates, bypassing React's batching.
 * Use sparingly - it can hurt performance.
 */
export function Case06_FlushSync() {
  const { logs, addLog, clearLogs } = useLogger();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const openModalNormal = () => {
    clearLogs();
    addLog('1. Opening modal (normal setState)', '#00ff00');
    
    setIsModalOpen(true);
    addLog('2. setState called (batched, async)', '#ffff00');
    
    // This will fail because modal isn't in DOM yet
    if (inputRef.current) {
      inputRef.current.focus();
      addLog('3. Focus succeeded', '#00ff00');
    } else {
      addLog('3. Focus failed - input not in DOM yet', '#ff0000');
    }
  };

  const openModalWithFlushSync = () => {
    clearLogs();
    addLog('1. Opening modal (with flushSync)', '#00ff00');
    
    // TODO: Use flushSync to force immediate DOM update
    // This makes setState synchronous, so the modal is immediately in DOM
    // Then you can focus the input without setTimeout
    
    // Your code here:
    // flushSync(() => {
    //   setIsModalOpen(true);
    // });
    // 
    // addLog('2. flushSync completed - DOM updated immediately', '#00ccff');
    // 
    // if (inputRef.current) {
    //   inputRef.current.focus();
    //   addLog('3. Focus succeeded (input is in DOM)', '#00ff00');
    // } else {
    //   addLog('3. Focus failed (this should not happen)', '#ff0000');
    // }

    addLog('2. TODO: Implement flushSync logic above', '#ff9900');
  };

  const closeModal = () => {
    setIsModalOpen(false);
    clearLogs();
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Case 6: flushSync</h2>
      <p>
        <strong>Scenario:</strong> Modal dialog with immediate input focus
      </p>
      <p>
        <strong>Key Learning:</strong> flushSync forces React to commit updates immediately,
        bypassing automatic batching. Use sparingly as it can hurt performance.
      </p>

      <div style={{ marginBottom: '12px' }}>
        <button
          onClick={openModalNormal}
          disabled={isModalOpen}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: isModalOpen ? 'not-allowed' : 'pointer',
            backgroundColor: isModalOpen ? '#666' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            marginRight: '8px'
          }}
        >
          Open Modal (Normal)
        </button>

        <button
          onClick={openModalWithFlushSync}
          disabled={isModalOpen}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: isModalOpen ? 'not-allowed' : 'pointer',
            backgroundColor: isModalOpen ? '#666' : '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Open Modal (flushSync)
        </button>
      </div>

      {isModalOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={closeModal}
        >
          <div
            style={{
              backgroundColor: 'white',
              padding: '24px',
              borderRadius: '8px',
              minWidth: '400px',
              maxWidth: '90%'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Modal Dialog</h3>
            <p>Check if the input is focused automatically:</p>
            <input
              ref={inputRef}
              type="text"
              placeholder="This should be auto-focused"
              style={{
                width: '100%',
                padding: '8px',
                fontSize: '14px',
                border: '2px solid #007bff',
                borderRadius: '4px',
                marginBottom: '12px'
              }}
            />
            <button
              onClick={closeModal}
              style={{
                padding: '8px 16px',
                fontSize: '14px',
                cursor: 'pointer',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px'
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <LogPanel logs={logs} />

      <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <strong>When to use flushSync:</strong>
        <ul>
          <li>Measuring DOM elements immediately after state change</li>
          <li>Integrating with third-party DOM libraries</li>
          <li>Forcing focus/scroll before next render</li>
        </ul>
        <strong style={{ color: '#dc3545' }}>Warning:</strong> Overuse can hurt performance by disabling batching!
      </div>
    </div>
  );
}

