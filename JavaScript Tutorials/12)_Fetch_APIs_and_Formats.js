// Run in browser console. For Node 18+ fetch is built-in; for older Node use node-fetch polyfill.
// Uncomment the next line if running in Node with node-fetch installed:
// const fetch = require('node-fetch');

// -----------------------------
// Utility: log with section tag
// -----------------------------
function log(section, ...args) {
  console.groupCollapsed(section);
  console.log(...args);
  console.groupEnd();
}

// -----------------------------
// CALLBACKS
// -----------------------------

// 1) Simple synchronous callback
function greet(name, cb) {
  cb(`Hello, ${name}!`);
}
greet("Kratu", msg => log("Callback - sync", msg));

// 2) Asynchronous callback (I/O style)
function fetchDataCallback(id, cb) {
  // simulate async I/O
  setTimeout(() => {
    if (id <= 0) return cb(new Error("invalid id"));
    cb(null, { id, value: `data-${id}` });
  }, 300);
}
fetchDataCallback(1, (err, res) => {
  if (err) return log("Callback - async", "Error:", err.message);
  log("Callback - async", "Result:", res);
});

// 3) Callback hell example using nested async steps
function step1(cb){ setTimeout(()=>cb(null,"one"),200); }
function step2(prev, cb){ setTimeout(()=>cb(null, prev+"->two"),200); }
function step3(prev, cb){ setTimeout(()=>cb(null, prev+"->three"),200); }

step1((e,r1)=>{
  if(e) return log("Callback Hell", "Error at step1", e);
  step2(r1,(e,r2)=>{
    if(e) return log("Callback Hell", "Error at step2", e);
    step3(r2,(e,r3)=>{
      if(e) return log("Callback Hell", "Error at step3", e);
      log("Callback Hell", "Final:", r3);
    });
  });
});

// -----------------------------
// AJAX (XMLHttpRequest) example
// -----------------------------
function ajaxGet(url, cb) {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", url, true);
  xhr.onreadystatechange = function() {
    if (xhr.readyState === 4) {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const json = JSON.parse(xhr.responseText);
          cb(null, json);
        } catch (err) {
          cb(err);
        }
      } else {
        cb(new Error("AJAX error: " + xhr.status));
      }
    }
  };
  xhr.send();
}

// Example usage (public JSON placeholder)
ajaxGet("https://jsonplaceholder.typicode.com/todos/1", (err, data) => {
  if (err) return log("AJAX", "Error:", err.message);
  log("AJAX", "Data:", data);
});

// -----------------------------
// PROMISES: creation, states, chaining
// -----------------------------
function fetchDataPromise(id) {
  return new Promise((resolve, reject) => {
    // pending -> fulfilled or rejected after timeout
    setTimeout(() => {
      if (id > 0) resolve({ id, value: `promise-data-${id}` });
      else reject(new Error("invalid id"));
    }, 300);
  });
}

// Observe promise states (illustrative only)
const p = fetchDataPromise(1);
log("Promise - initial", p); // pending
p.then(res => log("Promise - fulfilled", res))
 .catch(err => log("Promise - rejected", err.message));

// Promise chaining with .then() and .catch()
fetchDataPromise(2)
  .then(res => {
    // .then(res => ...) consumes the resolved value
    log("Promise chaining - step1", res);
    // return another promise to chain
    return fetchDataPromise(res.id + 1);
  })
  .then(res2 => log("Promise chaining - step2", res2))
  .catch(err => log("Promise chaining - error", err.message));

// Demonstrate .then() with no args (no-op) vs .then(res => ...)
fetchDataPromise(3)
  .then() // no-op; passes through the resolved value
  .then(res => log("Then no-op passed value to next then", res))
  .catch(err => log("Then no-op error", err.message));

// -----------------------------
// FETCH API: Request, Response, response.json()
// -----------------------------

// Helper to show Request and Response usage
async function fetchWithRequestResponse(url) {
  // Create a Request object (you can add headers, method, body, etc.)
  const req = new Request(url, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });
  log("Fetch - Request object", req);

  // Use fetch (returns a Promise resolving to a Response)
  const res = await fetch(req); // Response object
  log("Fetch - Response status", res.status, res.statusText);

  // Use response.json() to parse JSON body (returns a Promise)
  const data = await res.json();
  log("Fetch - Parsed JSON", data);

  return data;
}

// Promise chaining style with fetch
fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(response => {
    // response is a Response object
    log("Fetch chaining - got Response", response.status);
    // return response.json() which is a Promise resolving to parsed JSON
    return response.json();
  })
  .then(json => log("Fetch chaining - JSON", json))
  .catch(err => log("Fetch chaining - error", err.message));

// Async/await style (cleaner sequential flow)
async function fetchAsyncExample() {
  try {
    const data = await fetchWithRequestResponse("https://jsonplaceholder.typicode.com/posts/2");
    log("Fetch async/await - final data", data);
  } catch (err) {
    log("Fetch async/await - error", err.message);
  }
}
fetchAsyncExample();

// -----------------------------
// Combining fetch with Promise utilities
// -----------------------------
function fetchMultiple(ids) {
  // returns a Promise that resolves when all fetches complete
  const promises = ids.map(id =>
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then(r => {
        if (!r.ok) throw new Error("Network response was not ok");
        return r.json();
      })
  );
  return Promise.all(promises);
}

fetchMultiple([1,2,3])
  .then(results => log("Promise.all results", results))
  .catch(err => log("Promise.all error", err.message));

// -----------------------------
// Async/Await pairing inside a function
// -----------------------------
async function combinedFlow() {
  try {
    // 1) Use a Promise-based function
    const pRes = await fetchDataPromise(4);
    log("combinedFlow - promise result", pRes);

    // 2) Use fetch with async/await
    const post = await fetch("https://jsonplaceholder.typicode.com/posts/3")
      .then(r => r.json()); // mixing styles is allowed but avoid for clarity
    log("combinedFlow - fetched post", post);

    // 3) Return combined object
    return { pRes, post };
  } catch (err) {
    log("combinedFlow - error", err.message);
    throw err;
  }
}

combinedFlow()
  .then(result => log("combinedFlow - final", result))
  .catch(err => log("combinedFlow - final error", err.message));

// -----------------------------
// Quick comparison printed to console
// -----------------------------
setTimeout(() => {
  console.table([
    { Approach: "Callbacks", Readability: "Low (nested possible)", ErrorHandling: "Manual (err-first)", Composability: "Hard" },
    { Approach: "Promises", Readability: "Medium (chaining)", ErrorHandling: ".catch()", Composability: "Good (Promise.all, chaining)" },
    { Approach: "Async/Await", Readability: "High (synchronous style)", ErrorHandling: "try/catch", Composability: "Best for sequential flows" }
  ]);
}, 2000);

// -----------------------------
// Notes
// -----------------------------
// - response.json() returns a Promise that resolves to the parsed JSON object.
// - Request and Response are standard Web APIs; you can construct Request objects to customize fetch calls.
// - Use Promises or async/await to avoid callback hell; prefer async/await for sequential logic and Promises for parallel composition.
// - The AJAX example uses XMLHttpRequest to show legacy patterns; prefer fetch in modern code.
// - This file intentionally logs objects and states so you can inspect Promise/Request/Response behavior in the console.
