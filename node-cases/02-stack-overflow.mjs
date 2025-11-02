/**
 * Call Stack and Stack Overflow
 * 
 * This demonstrates how recursive functions can cause stack overflow
 * and how to fix it using async patterns.
 * 
 * Run: node node-cases/02-stack-overflow.mjs
 */

console.log('=== Call Stack Demonstration ===\n');

// Example 1: Recursive function that will overflow
function recursiveCountdown(n) {
  if (n === 0) {
    console.log('Countdown complete!');
    return;
  }
  console.log(`Counting: ${n}`);
  recursiveCountdown(n - 1); // Direct recursion - builds up call stack
}

// Example 2: Tail-call recursion (still overflows in JS)
function tailRecursiveCountdown(n, acc = 0) {
  if (n === 0) {
    console.log(`Countdown complete! Accumulated: ${acc}`);
    return acc;
  }
  return tailRecursiveCountdown(n - 1, acc + n);
}

// Example 3: Async recursion using setImmediate (prevents overflow)
function asyncCountdown(n) {
  if (n === 0) {
    console.log('Async countdown complete!');
    return;
  }
  console.log(`Async counting: ${n}`);
  setImmediate(() => asyncCountdown(n - 1)); // Clears stack between calls
}

// Safe demonstration with small numbers
console.log('--- Test 1: Small recursive countdown (safe) ---');
recursiveCountdown(5);

console.log('\n--- Test 2: Tail-recursive countdown (safe) ---');
tailRecursiveCountdown(5);

console.log('\n--- Test 3: Async countdown (safe for large numbers) ---');
asyncCountdown(5);

// Dangerous: This will cause stack overflow
// Uncomment to see the error (will crash the script)
// console.log('\n--- Test 4: Large recursive countdown (WILL OVERFLOW) ---');
// recursiveCountdown(100000);

// TODO: Implement a safe version of recursiveCountdown that can handle large numbers
// Use setImmediate or process.nextTick to clear the call stack between iterations
// Test it with n = 100000

console.log('\n--- Test 5: Your safe implementation ---');

function safeRecursiveCountdown(n) {
  // Your code here:
  // Hint: Use setImmediate to defer each recursive call
  // This allows the event loop to process other tasks and prevents stack overflow
  
  console.log('TODO: Implement safe recursive countdown');
}

safeRecursiveCountdown(10);

/**
 * Key Learnings:
 * 
 * 1. Call Stack Limit:
 *    - JavaScript has a limited call stack (~10,000-50,000 frames)
 *    - Deep recursion causes "Maximum call stack size exceeded"
 * 
 * 2. Tail Call Optimization:
 *    - JavaScript engines don't reliably optimize tail calls
 *    - Even tail-recursive functions can overflow
 * 
 * 3. Async Patterns:
 *    - setImmediate/setTimeout clear the call stack
 *    - Each iteration runs in a new event loop tick
 *    - Allows processing millions of iterations safely
 * 
 * 4. Trade-offs:
 *    - Async recursion is slower (event loop overhead)
 *    - But it prevents crashes for large datasets
 *    - Use for: tree traversal, large array processing, etc.
 */

