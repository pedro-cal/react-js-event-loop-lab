import { useState, useTransition } from 'react';
import { LogPanel, useLogger } from '../components/LogPanel';

/**
 * Case 7: startTransition (React 18+)
 * 
 * Real-world scenario: Search input with expensive filtering
 * - User types in search box
 * - Input updates immediately (high priority)
 * - Results filter in background (low priority)
 * - UI stays responsive during heavy computation
 * 
 * Key concept: startTransition marks updates as non-urgent, keeping UI responsive
 */
export function Case07_StartTransition() {
  const { logs, addLog, clearLogs } = useLogger();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredResults, setFilteredResults] = useState<string[]>([]);
  const [isPending] = useTransition();
  // const [isPending, startTransition] = useTransition(); // Uncomment when implementing TODO

  // Simulate expensive data
  const generateLargeDataset = () => {
    return Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}: ${Math.random().toString(36).substring(7)}`);
  };

  const largeDataset = generateLargeDataset();

  const handleSearchNormal = (value: string) => {
    clearLogs();
    addLog('1. User typed in search box', '#00ff00');
    
    setSearchTerm(value);
    addLog('2. Search term state updated', '#ffff00');
    
    // Expensive filtering operation
    const results = largeDataset.filter(item => 
      item.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredResults(results);
    
    addLog('3. Results filtered and updated (UI may freeze)', '#ff9900');
  };

  const handleSearchWithTransition = (value: string) => {
    clearLogs();
    addLog('1. User typed in search box', '#00ff00');
    
    // Update input immediately (high priority)
    setSearchTerm(value);
    addLog('2. Search term updated immediately', '#00ccff');
    
    // TODO: Wrap the expensive filtering in startTransition
    // This marks the update as low priority, keeping the UI responsive
    // The input will update instantly, but results will update when browser is idle
    
    // Your code here:
    // startTransition(() => {
    //   addLog('3. Starting transition (low priority update)', '#ffff00');
    //   const results = largeDataset.filter(item => 
    //     item.toLowerCase().includes(value.toLowerCase())
    //   );
    //   setFilteredResults(results);
    //   addLog('4. Results filtered in background', '#00ff00');
    // });

    addLog('3. TODO: Implement startTransition logic above', '#ff9900');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Case 7: startTransition (React 18+)</h2>
      <p>
        <strong>Scenario:</strong> Search input with expensive filtering operation
      </p>
      <p>
        <strong>Key Learning:</strong> startTransition marks state updates as non-urgent,
        allowing React to keep the UI responsive during heavy computations.
      </p>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Search (Normal - may freeze UI):
        </label>
        <input
          type="text"
          placeholder="Type to search 10,000 items..."
          onChange={(e) => handleSearchNormal(e.target.value)}
          style={{
            width: '100%',
            padding: '8px',
            fontSize: '14px',
            border: '2px solid #007bff',
            borderRadius: '4px',
            marginBottom: '16px'
          }}
        />

        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Search (With Transition - stays responsive):
        </label>
        <input
          type="text"
          value={searchTerm}
          placeholder="Type to search 10,000 items..."
          onChange={(e) => handleSearchWithTransition(e.target.value)}
          style={{
            width: '100%',
            padding: '8px',
            fontSize: '14px',
            border: '2px solid #28a745',
            borderRadius: '4px'
          }}
        />
        {isPending && (
          <div style={{ color: '#ff9900', marginTop: '8px' }}>
            ⏳ Filtering results in background...
          </div>
        )}
      </div>

      <div
        style={{
          border: '1px solid #ccc',
          borderRadius: '4px',
          padding: '12px',
          maxHeight: '200px',
          overflowY: 'auto',
          backgroundColor: '#f8f9fa',
          marginBottom: '12px'
        }}
      >
        <strong>Results: {filteredResults.length} items</strong>
        {filteredResults.slice(0, 20).map((item, idx) => (
          <div key={idx} style={{ padding: '4px 0', borderBottom: '1px solid #ddd' }}>
            {item}
          </div>
        ))}
        {filteredResults.length > 20 && (
          <div style={{ padding: '8px', color: '#666' }}>
            ... and {filteredResults.length - 20} more
          </div>
        )}
      </div>

      <LogPanel logs={logs} />

      <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <strong>startTransition Benefits:</strong>
        <ul>
          <li>Keeps UI responsive during expensive updates</li>
          <li>Input fields stay snappy and don't freeze</li>
          <li>React can interrupt low-priority work for urgent updates</li>
          <li>Use for: filtering, sorting, complex calculations, route transitions</li>
        </ul>
      </div>
    </div>
  );
}

