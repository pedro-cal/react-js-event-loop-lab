# Contributing to JavaScript Timing Lab

Thank you for your interest in contributing! This guide will help you add new timing scenarios to the lab.

## 🎯 What Makes a Good Case?

A good timing case should:

1. **Simulate a real production scenario** - Not "Hello World" examples
2. **Demonstrate a specific timing concept** - Focus on one key learning
3. **Include visual feedback** - Use LogPanel to show execution order
4. **Have a TODO section** - Leave room for practice/interview prep
5. **Include explanatory comments** - Help learners understand why, not just what

## 📝 Case Template

### React Case Template

```tsx
import { useState } from 'react';
import { LogPanel, useLogger } from '../components/LogPanel';

/**
 * Case XX: Your Case Name
 * 
 * Real-world scenario: Describe a production debugging situation
 * - What triggers the behavior
 * - What happens step by step
 * - Why timing matters here
 * 
 * Key concept: The main timing principle this demonstrates
 */
export function CaseXX_YourCaseName() {
  const { logs, addLog, clearLogs } = useLogger();
  const [state, setState] = useState(initialValue);

  const runExample = () => {
    clearLogs();
    addLog('1. First step description', '#00ff00');
    
    // Your timing logic here
    
    // TODO: Leave a key implementation step for practice
    // Provide hints about what to implement
    
    addLog('2. Next step description', '#00ccff');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Case XX: Your Case Name</h2>
      <p>
        <strong>Scenario:</strong> Brief description of the real-world situation
      </p>
      <p>
        <strong>Key Learning:</strong> What timing concept this teaches
      </p>

      <button
        onClick={runExample}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px'
        }}
      >
        Run Example
      </button>

      <LogPanel logs={logs} />

      <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <strong>Key Concepts:</strong>
        <ul>
          <li>Concept 1: Explanation</li>
          <li>Concept 2: Explanation</li>
        </ul>
      </div>
    </div>
  );
}
```

### Node.js Case Template

```javascript
/**
 * Node.js Example: Your Case Name
 * 
 * This demonstrates [timing concept] in Node.js
 * 
 * Run: node node-cases/XX-your-case.mjs
 */

console.log('=== Your Case Demonstration ===\n');

// Your demonstration code here

// TODO: Leave a section for practice
// Your code here:
// [hints about what to implement]

/**
 * Key Learnings:
 * 
 * 1. Concept 1:
 *    - Explanation
 *    - Why it matters
 * 
 * 2. Concept 2:
 *    - Explanation
 *    - When to use it
 */
```

## 🔧 Adding Your Case

### 1. Create the Case File

```bash
# For React cases
touch src/cases/Case09_YourCase.tsx

# For Node cases
touch node-cases/04-your-case.mjs
```

### 2. Implement the Case

Follow the template above and ensure:
- Clear, descriptive variable names
- Inline comments explaining timing behavior
- At least one TODO section
- Visual feedback via logs or UI changes

### 3. Register the Case (React only)

Add your case to `src/App.tsx`:

```tsx
import { Case09_YourCase } from './cases/Case09_YourCase';

const cases: CaseInfo[] = [
  // ... existing cases
  {
    id: 'case09',
    title: 'Your Case Title',
    description: 'Brief one-line description',
    component: Case09_YourCase
  }
];
```

### 4. Test Your Case

```bash
# For React cases
npm run dev
# Navigate to your case in the browser

# For Node cases
node node-cases/04-your-case.mjs
```

### 5. Update Documentation

Add your case to the README.md under the appropriate section.

## 🎨 Style Guidelines

### Code Style

- Use TypeScript for React components
- Use ES modules (.mjs) for Node scripts
- Prefer functional components over class components
- Use descriptive variable names (e.g., `isModalOpen` not `open`)

### Log Colors

Use consistent colors for log messages:
- `#00ff00` - Success, start of operation
- `#00ccff` - Info, intermediate steps
- `#ffff00` - Warning, important notes
- `#ff9900` - Caution, potential issues
- `#ff0000` - Error, failures
- `#ff00ff` - Special timing (useEffect, useLayoutEffect)

### Comments

```tsx
// Good: Explains WHY
// useEffect runs after paint, ensuring DOM is ready for scroll
useEffect(() => {
  scrollToBottom();
}, [messages]);

// Bad: Explains WHAT (obvious from code)
// Call useEffect
useEffect(() => {
  scrollToBottom();
}, [messages]);
```

## 📋 Checklist

Before submitting your case:

- [ ] Case simulates a real production scenario
- [ ] Includes clear inline comments
- [ ] Has at least one TODO section
- [ ] Uses LogPanel for visual feedback
- [ ] Includes explanation of timing behavior
- [ ] Follows naming conventions
- [ ] Tested and working
- [ ] Added to App.tsx (if React case)
- [ ] Updated README.md

## 💡 Case Ideas

Need inspiration? Consider these common timing scenarios:

### React
- Infinite scroll with intersection observer
- Debounced search input
- Optimistic UI updates
- Race condition handling
- Portal rendering timing
- Suspense boundary behavior

### Node.js
- Worker thread timing
- Stream backpressure
- Cluster IPC timing
- Timer coalescing
- Async iterator timing

## 🤝 Submitting

1. Fork the repository
2. Create a feature branch: `git checkout -b case/your-case-name`
3. Commit your changes: `git commit -m 'Add Case XX: Your Case Name'`
4. Push to the branch: `git push origin case/your-case-name`
5. Open a Pull Request

## ❓ Questions?

Open an issue with the `question` label and we'll help you out!

---

Thank you for helping make JavaScript timing concepts more accessible! 🎉

