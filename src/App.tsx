import { useState } from 'react';
import { Case01_MicrotaskVsMacrotask } from './cases/Case01_MicrotaskVsMacrotask';
import { Case02_UseEffectTiming } from './cases/Case02_UseEffectTiming';
import { Case03_UseLayoutEffect } from './cases/Case03_UseLayoutEffect';
import { Case04_SetTimeoutAfterState } from './cases/Case04_SetTimeoutAfterState';
import { Case05_RequestAnimationFrame } from './cases/Case05_RequestAnimationFrame';
import { Case06_FlushSync } from './cases/Case06_FlushSync';
import { Case07_StartTransition } from './cases/Case07_StartTransition';
import { Case08_MixedLayoutScroll } from './cases/Case08_MixedLayoutScroll';
import './App.css';

type CaseId = 
  | 'case01'
  | 'case02'
  | 'case03'
  | 'case04'
  | 'case05'
  | 'case06'
  | 'case07'
  | 'case08';

interface CaseInfo {
  id: CaseId;
  title: string;
  description: string;
  component: React.ComponentType;
}

const cases: CaseInfo[] = [
  {
    id: 'case01',
    title: 'Microtask vs Macrotask',
    description: 'Promise vs setTimeout execution order',
    component: Case01_MicrotaskVsMacrotask
  },
  {
    id: 'case02',
    title: 'useEffect Timing',
    description: 'Post-render effects and auto-scroll',
    component: Case02_UseEffectTiming
  },
  {
    id: 'case03',
    title: 'useLayoutEffect',
    description: 'Pre-paint measurements and animations',
    component: Case03_UseLayoutEffect
  },
  {
    id: 'case04',
    title: 'setTimeout After State',
    description: 'Deferring DOM interactions',
    component: Case04_SetTimeoutAfterState
  },
  {
    id: 'case05',
    title: 'requestAnimationFrame',
    description: 'Smooth 60fps animations',
    component: Case05_RequestAnimationFrame
  },
  {
    id: 'case06',
    title: 'flushSync',
    description: 'Forcing synchronous updates',
    component: Case06_FlushSync
  },
  {
    id: 'case07',
    title: 'startTransition',
    description: 'Non-blocking state updates',
    component: Case07_StartTransition
  },
  {
    id: 'case08',
    title: 'Mixed Layout + Scroll',
    description: 'Combining effects for smooth UX',
    component: Case08_MixedLayoutScroll
  }
];

function App() {
  const [selectedCase, setSelectedCase] = useState<CaseId>('case01');

  const CurrentCase = cases.find(c => c.id === selectedCase)?.component || (() => <div>Case not found</div>);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>⏱️ JavaScript Timing Lab</h1>
        <p>Master JavaScript and React execution timing through hands-on practice</p>
      </header>

      <div className="app-layout">
        <nav className="sidebar">
          <h3>Cases</h3>
          <ul className="case-list">
            {cases.map((caseInfo) => (
              <li key={caseInfo.id}>
                <button
                  className={`case-button ${selectedCase === caseInfo.id ? 'active' : ''}`}
                  onClick={() => setSelectedCase(caseInfo.id)}
                >
                  <div className="case-button-title">{caseInfo.title}</div>
                  <div className="case-button-desc">{caseInfo.description}</div>
                </button>
              </li>
            ))}
          </ul>

          <div className="sidebar-footer">
            <p><strong>Node Examples:</strong></p>
            <code style={{ fontSize: '11px', display: 'block', marginTop: '8px' }}>
              node node-cases/01-event-loop.mjs
            </code>
            <code style={{ fontSize: '11px', display: 'block', marginTop: '4px' }}>
              node node-cases/02-stack-overflow.mjs
            </code>
            <code style={{ fontSize: '11px', display: 'block', marginTop: '4px' }}>
              node node-cases/03-promise-chain.mjs
            </code>
          </div>
        </nav>

        <main className="main-content">
          <CurrentCase />
        </main>
      </div>
    </div>
  );
}

export default App;
