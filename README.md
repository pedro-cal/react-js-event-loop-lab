# ⏱️ JavaScript Timing Lab

A hands-on, interview-style practice lab for mastering JavaScript and React execution timing. This project simulates real-world scenarios that frontend developers encounter when debugging async behavior, event loops, and React lifecycle timing.

## 🎯 Goals

- **Realistic scenarios**: Each case simulates actual production debugging situations
- **Hands-on learning**: Fill in `//TODO` sections like you would in a timed interview
- **Visual feedback**: See execution order in real-time with on-screen logs
- **Production-ready patterns**: Learn timing concepts used in real applications

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Run Node.js examples
node node-cases/01-event-loop.mjs
node node-cases/02-stack-overflow.mjs
node node-cases/03-promise-chain.mjs
```

**👉 New to this lab? Check out [GETTING_STARTED.md](GETTING_STARTED.md) for a detailed walkthrough!**

## 📁 Project Structure

```
js-timing-lab/
├── src/
│   ├── cases/              # 8 React timing scenarios
│   │   ├── Case01_MicrotaskVsMacrotask.tsx
│   │   ├── Case02_UseEffectTiming.tsx
│   │   ├── Case03_UseLayoutEffect.tsx
│   │   ├── Case04_SetTimeoutAfterState.tsx
│   │   ├── Case05_RequestAnimationFrame.tsx
│   │   ├── Case06_FlushSync.tsx
│   │   ├── Case07_StartTransition.tsx
│   │   └── Case08_MixedLayoutScroll.tsx
│   ├── components/
│   │   └── LogPanel.tsx    # Visual log display utility
│   ├── App.tsx             # Case router/switcher
│   └── main.tsx
├── node-cases/             # Node.js timing examples
│   ├── 01-event-loop.mjs
│   ├── 02-stack-overflow.mjs
│   └── 03-promise-chain.mjs
└── README.md
```

## 📚 Cases Overview

### React Cases (Browser)

#### 1. **Microtask vs Macrotask**
**Scenario**: Form submission with API call and UI feedback  
**Concepts**: Promise (microtask) vs setTimeout (macrotask) execution order  
**TODO**: Add a validation Promise and observe its execution timing

#### 2. **useEffect Timing (Post-Render)**
**Scenario**: Chat application with auto-scroll to latest message  
**Concepts**: useEffect runs AFTER browser paint  
**TODO**: Implement scroll logic using refs and observe timing

#### 3. **useLayoutEffect (Pre-Paint)**
**Scenario**: Expandable card with smooth animation  
**Concepts**: useLayoutEffect runs BEFORE browser paint  
**TODO**: Measure element height and apply animation without flicker

#### 4. **setTimeout After State Update**
**Scenario**: Dropdown menu with auto-focus on search input  
**Concepts**: Deferring DOM interactions until after React commits  
**TODO**: Use setTimeout to focus input after it's rendered to DOM

#### 5. **requestAnimationFrame**
**Scenario**: Smooth box animation synced with browser refresh  
**Concepts**: 60fps animations vs setTimeout jank  
**TODO**: Implement setTimeout-based animation and compare smoothness

#### 6. **flushSync**
**Scenario**: Modal dialog with immediate input focus  
**Concepts**: Forcing synchronous DOM updates  
**TODO**: Use flushSync to bypass React's batching for immediate focus

#### 7. **startTransition (React 18+)**
**Scenario**: Search input with expensive filtering (10,000 items)  
**Concepts**: Non-blocking state updates for responsive UI  
**TODO**: Wrap filtering logic in startTransition to prevent UI freeze

#### 8. **Mixed Layout + Scroll**
**Scenario**: FAQ accordion with measurement and auto-scroll  
**Concepts**: Combining useLayoutEffect (measure) + useEffect (scroll)  
**TODO**: Implement smooth scroll after measuring expanded section

### Node.js Cases (Terminal)

#### 1. **Event Loop** (`01-event-loop.mjs`)
Demonstrates microtask vs macrotask execution order in Node.js event loop  
**TODO**: Add file I/O operation and observe its timing

#### 2. **Stack Overflow** (`02-stack-overflow.mjs`)
Shows how recursive functions cause stack overflow and how to fix it  
**TODO**: Implement safe recursive countdown using setImmediate

#### 3. **Promise Chains** (`03-promise-chain.mjs`)
Explores promise chaining, parallel execution, and error handling  
**TODO**: Use Promise.allSettled to handle partial failures gracefully

## 🎓 How to Use This Lab

### For Self-Study

1. **Read the scenario** - Understand the real-world problem
2. **Run the case** - Click "Run" and observe the logs
3. **Study the code** - Read inline comments explaining timing
4. **Fill in TODOs** - Complete the missing implementation
5. **Test your solution** - Run again and verify correct behavior
6. **Compare timing** - Notice differences in execution order

### For Interview Practice

1. **Set a timer** (15-20 minutes per case)
2. **Read only the TODO comment** (don't peek at surrounding code)
3. **Implement the solution** from scratch
4. **Explain your reasoning** out loud (as if in an interview)
5. **Run and debug** until logs show correct order

### For Teaching

1. **Live demo** each case in order
2. **Ask students to predict** execution order before running
3. **Have them fill TODOs** in pairs
4. **Discuss trade-offs** (performance, complexity, readability)

## 🔧 Adding New Cases

Want to add your own timing scenarios? Follow this template:

```tsx
// src/cases/Case09_YourScenario.tsx
import { useState } from 'react';
import { LogPanel, useLogger } from '../components/LogPanel';

/**
 * Case 9: Your Scenario Name
 * 
 * Real-world scenario: Describe a production debugging situation
 * 
 * Key concept: What timing concept does this demonstrate?
 */
export function Case09_YourScenario() {
  const { logs, addLog, clearLogs } = useLogger();

  const runExample = () => {
    clearLogs();
    addLog('1. First step', '#00ff00');
    
    // Your timing logic here
    
    // TODO: Leave a key step for practice
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Case 9: Your Scenario</h2>
      <p><strong>Scenario:</strong> Describe the real-world situation</p>
      <p><strong>Key Learning:</strong> Explain the timing concept</p>

      <button onClick={runExample}>Run Example</button>
      <LogPanel logs={logs} />

      <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#f5f5f5' }}>
        <strong>Expected Behavior:</strong>
        <ul>
          <li>Step 1: What happens first</li>
          <li>Step 2: What happens next</li>
        </ul>
      </div>
    </div>
  );
}
```

Then add it to `App.tsx`:

```tsx
import { Case09_YourScenario } from './cases/Case09_YourScenario';

const cases: CaseInfo[] = [
  // ... existing cases
  {
    id: 'case09',
    title: 'Your Scenario',
    description: 'Brief description',
    component: Case09_YourScenario
  }
];
```

## 🧠 Key Concepts Covered

### JavaScript Event Loop
- **Call Stack**: Synchronous code execution
- **Microtasks**: Promises, process.nextTick (higher priority)
- **Macrotasks**: setTimeout, setImmediate, I/O callbacks
- **Execution Order**: Stack → Microtasks → Macrotasks

### React Timing
- **useEffect**: Runs after browser paint (async)
- **useLayoutEffect**: Runs before browser paint (sync)
- **flushSync**: Forces immediate synchronous update
- **startTransition**: Marks updates as non-urgent
- **requestAnimationFrame**: Syncs with browser refresh (60fps)

### Common Patterns
- **Deferred Focus**: setTimeout after setState
- **Smooth Animations**: requestAnimationFrame over setTimeout
- **Flicker Prevention**: useLayoutEffect for measurements
- **Responsive UI**: startTransition for expensive updates
- **Safe Recursion**: setImmediate to prevent stack overflow

## 🎯 Interview Questions Covered

This lab prepares you for questions like:

- "Explain the difference between microtasks and macrotasks"
- "When would you use useLayoutEffect instead of useEffect?"
- "How do you prevent UI freezing during expensive computations?"
- "Why doesn't my ref.current.focus() work after setState?"
- "What's the difference between Promise.all and Promise.allSettled?"
- "How can you safely process a large array without stack overflow?"

## 📖 Further Reading

- [MDN: Event Loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop)
- [React Docs: useEffect](https://react.dev/reference/react/useEffect)
- [React Docs: useLayoutEffect](https://react.dev/reference/react/useLayoutEffect)
- [React 18: startTransition](https://react.dev/reference/react/startTransition)
- [Jake Archibald: Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)

## 🤝 Contributing

Found a bug or have a great timing scenario to add? Contributions welcome!

1. Fork the repository
2. Create a new case following the template
3. Add inline comments explaining the timing
4. Include at least one TODO for practice
5. Submit a pull request

## 📝 License

MIT License - feel free to use this for learning, teaching, or interview prep!

---

**Happy timing! ⏱️**

*Remember: The best way to learn timing is to break things, observe the logs, and fix them. Don't be afraid to experiment!*
