/**
 * Node.js Event Loop: Microtask vs Macrotask
 * 
 * This demonstrates the execution order of different async operations
 * in Node.js event loop.
 * 
 * Run: node node-cases/01-event-loop.mjs
 */

console.log('=== Event Loop Demonstration ===\n');

console.log('1. Synchronous code starts');

// Macrotask: setTimeout (goes to timer phase)
setTimeout(() => {
  console.log('5. setTimeout 0ms (macrotask - timer phase)');
}, 0);

// Macrotask: setImmediate (goes to check phase)
setImmediate(() => {
  console.log('6. setImmediate (macrotask - check phase)');
});

// Microtask: Promise
Promise.resolve().then(() => {
  console.log('3. Promise.then (microtask)');
  
  // Nested microtask
  Promise.resolve().then(() => {
    console.log('4. Nested Promise.then (microtask)');
  });
});

// Microtask: process.nextTick (highest priority in Node.js)
process.nextTick(() => {
  console.log('2. process.nextTick (microtask - highest priority)');
});

console.log('1.5. Synchronous code ends');

/**
 * Expected Output Order (may vary by Node.js version):
 * 1. Synchronous code starts
 * 1.5. Synchronous code ends
 * 2. process.nextTick (microtask - highest priority)
 * 3. Promise.then (microtask)
 * 4. Nested Promise.then (microtask)
 * 5. setTimeout 0ms (macrotask - timer phase)
 * 6. setImmediate (macrotask - check phase)
 * 
 * Note: In some Node.js versions, the order between nextTick and Promises may vary.
 * Both are microtasks, but nextTick typically has higher priority.
 * 
 * Why this order?
 * - Synchronous code runs first
 * - Microtasks run before any macrotasks
 * - process.nextTick and Promises are both microtasks
 * - setTimeout and setImmediate are macrotasks
 * - setImmediate vs setTimeout order can vary based on system timing
 */

// TODO: Add a file I/O operation using fs.readFile
// Observe where it appears in the execution order
// Hint: File I/O callbacks run in the poll phase, after timers but before check

// Your code here:
// import fs from 'fs';
// fs.readFile('./package.json', 'utf8', (err, data) => {
//   if (!err) {
//     console.log('7. fs.readFile callback (I/O phase)');
//   }
// });

