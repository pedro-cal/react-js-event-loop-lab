import { useState, useEffect, useRef } from 'react';

export interface LogEntry {
  id: number;
  message: string;
  timestamp: number;
  color?: string;
}

interface LogPanelProps {
  logs: LogEntry[];
  autoScroll?: boolean;
}

/**
 * LogPanel - A visual log display component
 * 
 * Shows execution order and timing information on screen.
 * Useful for observing async behavior, event loop, and React lifecycle timing.
 */
export function LogPanel({ logs, autoScroll = true }: LogPanelProps) {
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoScroll && logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, autoScroll]);

  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '4px',
      padding: '12px',
      minHeight: '200px',
      maxHeight: '400px',
      overflowY: 'auto',
      backgroundColor: '#1e1e1e',
      fontFamily: 'monospace',
      fontSize: '13px',
      marginTop: '16px'
    }}>
      {logs.length === 0 ? (
        <div style={{ color: '#666' }}>No logs yet. Click "Run" to start.</div>
      ) : (
        logs.map((log) => (
          <div
            key={log.id}
            style={{
              padding: '4px 0',
              color: log.color || '#00ff00',
              borderBottom: '1px solid #333'
            }}
          >
            <span style={{ color: '#888', marginRight: '8px' }}>
              [{log.timestamp.toFixed(2)}ms]
            </span>
            {log.message}
          </div>
        ))
      )}
      <div ref={logEndRef} />
    </div>
  );
}

/**
 * Hook to manage logs with timestamp tracking
 */
export function useLogger() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const startTimeRef = useRef<number>(Date.now());
  const logIdRef = useRef(0);

  const addLog = (message: string, color?: string) => {
    const timestamp = Date.now() - startTimeRef.current;
    setLogs((prev) => [
      ...prev,
      { id: logIdRef.current++, message, timestamp, color }
    ]);
  };

  const clearLogs = () => {
    setLogs([]);
    startTimeRef.current = Date.now();
    logIdRef.current = 0;
  };

  return { logs, addLog, clearLogs };
}

