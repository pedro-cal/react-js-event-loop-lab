# ⚡ Quick Reference: JavaScript & React Timing

A cheat sheet for execution timing in JavaScript and React.

## 🔄 JavaScript Event Loop

### Execution Order

```
1. Call Stack (Synchronous code)
   ↓
2. Microtask Queue
   - process.nextTick (Node.js, highest priority)
   - Promise callbacks (.then, .catch, .finally)
   - queueMicrotask
   ↓
3. Macrotask Queue
   - setTimeout / setInterval
   - setImmediate (Node.js)
   - I/O callbacks
   - requestAnimationFrame (Browser)
```

### Quick Examples

```javascript
// Synchronous - runs immediately
console.log('1. Sync');

// Microtask - runs before macrotasks
Promise.resolve().then(() => console.log('2. Promise'));

// Macrotask - runs last
setTimeout(() => console.log('3. Timeout'), 0);

// Output: 1. Sync → 2. Promise → 3. Timeout
```

## ⚛️ React Timing

### Hook Execution Order

```
1. Render Phase
   - Component function executes
   - useState, useMemo, useCallback run
   ↓
2. Commit Phase
   - React updates DOM
   ↓
3. useLayoutEffect (Synchronous)
   - Runs BEFORE browser paint
   - Blocks visual updates
   ↓
4. Browser Paint
   - User sees changes
   ↓
5. useEffect (Asynchronous)
   - Runs AFTER browser paint
   - Non-blocking
```

### When to Use Each Hook

| Hook | Timing | Use Case |
|------|--------|----------|
| `useEffect` | After paint | Data fetching, subscriptions, side effects |
| `useLayoutEffect` | Before paint | DOM measurements, prevent flicker |
| `useMemo` | During render | Expensive calculations |
| `useCallback` | During render | Memoize functions |

## 🎯 Common Patterns

### Pattern 1: Focus After Render

```tsx
// ❌ Won't work - input not in DOM yet
const [show, setShow] = useState(false);
setShow(true);
inputRef.current?.focus(); // null!

// ✅ Option 1: setTimeout
setShow(true);
setTimeout(() => inputRef.current?.focus(), 0);

// ✅ Option 2: useEffect
useEffect(() => {
  if (show) inputRef.current?.focus();
}, [show]);

// ✅ Option 3: flushSync (React 18+)
flushSync(() => setShow(true));
inputRef.current?.focus();
```

### Pattern 2: Smooth Animations

```tsx
// ❌ Janky - not synced with refresh rate
const animate = () => {
  setPosition(p => p + 1);
  setTimeout(animate, 16);
};

// ✅ Smooth - synced with 60fps
const animate = () => {
  setPosition(p => p + 1);
  requestAnimationFrame(animate);
};
```

### Pattern 3: Prevent Flicker

```tsx
// ❌ May flicker - measures after paint
useEffect(() => {
  const height = ref.current.offsetHeight;
  applyAnimation(height);
}, []);

// ✅ No flicker - measures before paint
useLayoutEffect(() => {
  const height = ref.current.offsetHeight;
  applyAnimation(height);
}, []);
```

### Pattern 4: Responsive UI

```tsx
// ❌ UI freezes during filtering
const handleSearch = (term) => {
  setSearchTerm(term);
  const results = expensiveFilter(term);
  setResults(results);
};

// ✅ UI stays responsive
const handleSearch = (term) => {
  setSearchTerm(term); // Updates immediately
  startTransition(() => {
    const results = expensiveFilter(term);
    setResults(results); // Updates when idle
  });
};
```

### Pattern 5: Safe Recursion

```javascript
// ❌ Stack overflow with large n
function recursiveCount(n) {
  if (n === 0) return;
  recursiveCount(n - 1);
}

// ✅ Safe for any n
function safeCount(n) {
  if (n === 0) return;
  setImmediate(() => safeCount(n - 1));
}
```

## 🚀 Performance Tips

### 1. Batch State Updates

```tsx
// ❌ Multiple renders
setName('Alice');
setAge(30);
setCity('NYC');

// ✅ Single render (React 18+)
// Automatic batching in event handlers

// ✅ Force batching (React 17)
unstable_batchedUpdates(() => {
  setName('Alice');
  setAge(30);
  setCity('NYC');
});
```

### 2. Defer Non-Urgent Work

```tsx
// ❌ Blocks UI
const handleClick = () => {
  setLoading(true);
  const result = heavyComputation();
  setResult(result);
  setLoading(false);
};

// ✅ Stays responsive
const handleClick = () => {
  setLoading(true);
  startTransition(() => {
    const result = heavyComputation();
    setResult(result);
    setLoading(false);
  });
};
```

### 3. Avoid Layout Thrashing

```tsx
// ❌ Forces multiple reflows
elements.forEach(el => {
  const height = el.offsetHeight; // Read
  el.style.height = height * 2 + 'px'; // Write
});

// ✅ Batch reads, then writes
const heights = elements.map(el => el.offsetHeight);
elements.forEach((el, i) => {
  el.style.height = heights[i] * 2 + 'px';
});
```

## 🐛 Common Pitfalls

### Pitfall 1: Stale Closures

```tsx
// ❌ Always logs 0
const [count, setCount] = useState(0);
useEffect(() => {
  setInterval(() => console.log(count), 1000);
}, []); // count is stale

// ✅ Always logs current count
useEffect(() => {
  const id = setInterval(() => console.log(count), 1000);
  return () => clearInterval(id);
}, [count]); // Re-subscribe when count changes
```

### Pitfall 2: Race Conditions

```tsx
// ❌ Race condition
useEffect(() => {
  fetchUser(userId).then(setUser);
}, [userId]);

// ✅ Ignore stale responses
useEffect(() => {
  let ignore = false;
  fetchUser(userId).then(user => {
    if (!ignore) setUser(user);
  });
  return () => { ignore = true; };
}, [userId]);
```

### Pitfall 3: Infinite Loops

```tsx
// ❌ Infinite loop
useEffect(() => {
  setCount(count + 1);
}, [count]);

// ✅ Runs once
useEffect(() => {
  setCount(c => c + 1);
}, []);
```

## 📊 Timing Comparison

| Operation | Timing | Blocks Paint? | Use Case |
|-----------|--------|---------------|----------|
| Sync code | Immediate | Yes | Quick calculations |
| Promise | Next microtask | Yes | API calls |
| setTimeout(0) | Next macrotask | No | Defer work |
| requestAnimationFrame | Next frame (~16ms) | No | Animations |
| useLayoutEffect | Before paint | Yes | Measurements |
| useEffect | After paint | No | Side effects |
| flushSync | Immediate | Yes | Force update |
| startTransition | When idle | No | Heavy work |

## 🎓 Interview Questions

### Q: What's the difference between microtasks and macrotasks?

**A:** Microtasks (Promises) run before macrotasks (setTimeout) in each event loop tick. All microtasks execute before any macrotask.

### Q: When should I use useLayoutEffect instead of useEffect?

**A:** Use `useLayoutEffect` when you need to:
- Measure DOM elements
- Prevent visual flicker
- Synchronously update before paint

Use `useEffect` for everything else (it's non-blocking).

### Q: Why doesn't my focus() work after setState?

**A:** setState is asynchronous. The element isn't in DOM yet. Use `setTimeout`, `useEffect`, or `flushSync`.

### Q: How do I prevent UI freezing during expensive operations?

**A:** Use `startTransition` (React 18+) to mark updates as non-urgent, or break work into chunks with `setTimeout`.

### Q: What's the execution order: sync → Promise → setTimeout?

**A:** 
1. Synchronous code (call stack)
2. Promises (microtask queue)
3. setTimeout (macrotask queue)

## 🔗 Resources

- [MDN: Event Loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop)
- [React Docs: useEffect](https://react.dev/reference/react/useEffect)
- [Jake Archibald: Tasks & Microtasks](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)
- [React 18: Concurrent Features](https://react.dev/blog/2022/03/29/react-v18)

---

**Pro Tip:** When in doubt, log it! Use console.log with timestamps to observe execution order.

