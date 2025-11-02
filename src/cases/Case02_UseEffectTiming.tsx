import { useState, useEffect, useRef } from 'react';
import { LogPanel, useLogger } from '../components/LogPanel';

/**
 * Case 2: useEffect Timing (Post-Render)
 * 
 * Real-world scenario: Chat application auto-scroll
 * - New message arrives
 * - React renders the message to DOM
 * - Browser paints the screen
 * - useEffect runs and scrolls to bottom
 * 
 * Key concept: useEffect runs AFTER the browser paint, ensuring DOM is ready
 */
export function Case02_UseEffectTiming() {
  const { logs, addLog, clearLogs } = useLogger();
  const [messages, setMessages] = useState<string[]>([]);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length > 0) {
      addLog(`3. useEffect runs (after paint) - Messages count: ${messages.length}`, '#ff00ff');
      
      // TODO: Implement auto-scroll logic
      // Scroll the chatContainerRef to the bottom
      // Hint: Use scrollTop and scrollHeight properties
      
      // Your code here:
      // if (chatContainerRef.current) {
      //   chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
      //   addLog('4. Scrolled to bottom of chat', '#00ff00');
      // }
    }
  }, [messages, addLog]);

  const addMessage = () => {
    clearLogs();
    addLog('1. Button clicked - Adding new message', '#00ff00');
    
    setMessages((prev) => {
      const newMessages = [...prev, `Message ${prev.length + 1}: Hello at ${new Date().toLocaleTimeString()}`];
      addLog('2. State updated - React will re-render', '#ffff00');
      return newMessages;
    });

    // This log happens synchronously, before useEffect
    addLog('2.5. Synchronous code after setState', '#ffaa00');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Case 2: useEffect Timing (Post-Render)</h2>
      <p>
        <strong>Scenario:</strong> Chat application with auto-scroll to latest message
      </p>
      <p>
        <strong>Key Learning:</strong> useEffect runs AFTER React commits to DOM and browser paints.
        This ensures elements are visible before we interact with them.
      </p>

      <button
        onClick={addMessage}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          backgroundColor: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          marginBottom: '12px'
        }}
      >
        Add Message
      </button>

      <div
        ref={chatContainerRef}
        style={{
          border: '2px solid #007bff',
          borderRadius: '4px',
          padding: '12px',
          height: '150px',
          overflowY: 'auto',
          backgroundColor: '#f8f9fa',
          marginBottom: '12px'
        }}
      >
        {messages.length === 0 ? (
          <div style={{ color: '#666' }}>No messages yet</div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} style={{ padding: '4px 0', borderBottom: '1px solid #ddd' }}>
              {msg}
            </div>
          ))
        )}
      </div>

      <LogPanel logs={logs} />

      <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <strong>Execution Flow:</strong>
        <ol>
          <li>setState is called</li>
          <li>React re-renders component</li>
          <li>React commits changes to DOM</li>
          <li>Browser paints the screen</li>
          <li>useEffect callback runs</li>
        </ol>
      </div>
    </div>
  );
}

