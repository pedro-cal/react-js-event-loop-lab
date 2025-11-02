import { useState, useRef } from 'react';
import { LogPanel, useLogger } from '../components/LogPanel';

/**
 * Case 4: setTimeout After State Update
 * 
 * Real-world scenario: Dropdown with auto-focus
 * - User opens dropdown menu
 * - Dropdown renders to DOM
 * - Wait one tick for DOM commit
 * - Focus the search input inside dropdown
 * 
 * Key concept: setTimeout(fn, 0) defers execution until after React commits to DOM
 */
export function Case04_SetTimeoutAfterState() {
  const { logs, addLog, clearLogs } = useLogger();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const openDropdown = () => {
    clearLogs();
    addLog('1. Opening dropdown', '#00ff00');
    
    setIsDropdownOpen(true);
    addLog('2. State updated to open', '#ffff00');

    // Without setTimeout, the input might not be in DOM yet
    addLog('3. Attempting to focus (input may not exist yet)', '#ff9900');

    // TODO: Implement focus logic using setTimeout
    // The input only exists in DOM after React commits the state change
    // Use setTimeout to defer the focus call until after DOM update
    
    // Your code here:
    // setTimeout(() => {
    //   if (inputRef.current) {
    //     inputRef.current.focus();
    //     addLog('5. Input focused successfully (after DOM commit)', '#00ff00');
    //   } else {
    //     addLog('5. Input still not found (this should not happen)', '#ff0000');
    //   }
    // }, 0);

    addLog('4. Scheduled focus for next tick', '#00ccff');
  };

  const closeDropdown = () => {
    setIsDropdownOpen(false);
    clearLogs();
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Case 4: setTimeout After State Update</h2>
      <p>
        <strong>Scenario:</strong> Dropdown menu with auto-focus on search input
      </p>
      <p>
        <strong>Key Learning:</strong> setTimeout with 0ms delay defers execution until after
        React commits changes to DOM, ensuring elements exist before interaction.
      </p>

      <div style={{ marginBottom: '12px' }}>
        <button
          onClick={openDropdown}
          disabled={isDropdownOpen}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: isDropdownOpen ? 'not-allowed' : 'pointer',
            backgroundColor: isDropdownOpen ? '#666' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            marginRight: '8px'
          }}
        >
          Open Dropdown
        </button>

        {isDropdownOpen && (
          <button
            onClick={closeDropdown}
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
            Close Dropdown
          </button>
        )}
      </div>

      {isDropdownOpen && (
        <div
          style={{
            border: '2px solid #007bff',
            borderRadius: '4px',
            padding: '16px',
            backgroundColor: '#f8f9fa',
            marginBottom: '12px'
          }}
        >
          <h4>Dropdown Menu</h4>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search items..."
            style={{
              width: '100%',
              padding: '8px',
              fontSize: '14px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              marginTop: '8px'
            }}
          />
          <div style={{ marginTop: '12px' }}>
            <div style={{ padding: '8px', cursor: 'pointer' }}>Option 1</div>
            <div style={{ padding: '8px', cursor: 'pointer' }}>Option 2</div>
            <div style={{ padding: '8px', cursor: 'pointer' }}>Option 3</div>
          </div>
        </div>
      )}

      <LogPanel logs={logs} />

      <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <strong>Why setTimeout?</strong>
        <ul>
          <li>setState is asynchronous - React batches updates</li>
          <li>DOM elements don't exist immediately after setState</li>
          <li>setTimeout(fn, 0) pushes callback to next event loop tick</li>
          <li>By then, React has committed changes to DOM</li>
        </ul>
      </div>
    </div>
  );
}

