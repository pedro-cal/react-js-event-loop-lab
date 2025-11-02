/**
 * Promise Chains and Error Handling
 * 
 * This demonstrates promise chaining, error propagation,
 * and the difference between .then/.catch and async/await.
 * 
 * Run: node node-cases/03-promise-chain.mjs
 */

console.log('=== Promise Chain Demonstration ===\n');

// Simulate async API calls
function fetchUser(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId === 1) {
        resolve({ id: 1, name: 'Alice', teamId: 10 });
      } else {
        reject(new Error('User not found'));
      }
    }, 100);
  });
}

function fetchTeam(teamId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: teamId, name: 'Engineering', members: 25 });
    }, 100);
  });
}

function fetchProjects(teamId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: 'Project Alpha' },
        { id: 2, name: 'Project Beta' }
      ]);
    }, 100);
  });
}

// Example 1: Promise chain with .then()
console.log('--- Example 1: Promise Chain ---');
fetchUser(1)
  .then((user) => {
    console.log('1. User fetched:', user.name);
    return fetchTeam(user.teamId);
  })
  .then((team) => {
    console.log('2. Team fetched:', team.name);
    return fetchProjects(team.id);
  })
  .then((projects) => {
    console.log('3. Projects fetched:', projects.length);
  })
  .catch((error) => {
    console.error('Error in chain:', error.message);
  });

// Example 2: Async/await (cleaner syntax)
async function fetchUserData() {
  try {
    console.log('\n--- Example 2: Async/Await ---');
    const user = await fetchUser(1);
    console.log('1. User fetched:', user.name);
    
    const team = await fetchTeam(user.teamId);
    console.log('2. Team fetched:', team.name);
    
    const projects = await fetchProjects(team.id);
    console.log('3. Projects fetched:', projects.length);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

setTimeout(() => fetchUserData(), 500);

// Example 3: Parallel promises with Promise.all()
async function fetchAllData() {
  console.log('\n--- Example 3: Parallel Promises ---');
  const start = Date.now();
  
  try {
    const user = await fetchUser(1);
    
    // These run in parallel
    const [team, projects] = await Promise.all([
      fetchTeam(user.teamId),
      fetchProjects(user.teamId)
    ]);
    
    const elapsed = Date.now() - start;
    console.log(`Fetched team (${team.name}) and ${projects.length} projects in ${elapsed}ms`);
    console.log('Note: Parallel execution is ~2x faster than sequential!');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

setTimeout(() => fetchAllData(), 1000);

// TODO: Implement a function that handles partial failures
// Use Promise.allSettled() to fetch multiple users
// Some will succeed, some will fail - handle both cases gracefully

async function fetchMultipleUsers() {
  console.log('\n--- Example 4: Promise.allSettled (TODO) ---');
  
  // Your code here:
  // const userIds = [1, 2, 3]; // User 1 exists, 2 and 3 don't
  // const results = await Promise.allSettled(
  //   userIds.map(id => fetchUser(id))
  // );
  // 
  // results.forEach((result, index) => {
  //   if (result.status === 'fulfilled') {
  //     console.log(`User ${userIds[index]}: ${result.value.name}`);
  //   } else {
  //     console.log(`User ${userIds[index]}: ${result.reason.message}`);
  //   }
  // });
  
  console.log('TODO: Implement Promise.allSettled example');
}

setTimeout(() => fetchMultipleUsers(), 1500);

/**
 * Key Learnings:
 * 
 * 1. Promise.all():
 *    - Runs promises in parallel
 *    - Fails fast if any promise rejects
 *    - Use when all operations must succeed
 * 
 * 2. Promise.allSettled():
 *    - Runs promises in parallel
 *    - Waits for all to complete (success or failure)
 *    - Use when you need results from all, even if some fail
 * 
 * 3. Promise.race():
 *    - Returns first settled promise
 *    - Use for timeouts or fastest response
 * 
 * 4. Error Handling:
 *    - Errors propagate down the chain
 *    - .catch() handles any error in the chain
 *    - try/catch with async/await is more readable
 */

