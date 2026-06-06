// Execution Patterns and Order in JavaScript: Callbacks, Promises, Async/Await

// ---------- CALLBACKS ----------
// Simple callback (synchronous style)
function greet(name, cb) {
  cb(`Hello, ${name}`);
}
greet("Kratu", msg => console.log(msg)); // Hello, Kratu

// Asynchronous callback (I/O style)
function fetchDataCallback(id, cb) {
  setTimeout(() => cb(null, { id, value: "data" }), 300);
}
fetchDataCallback(1, (err, res) => {
  if (err) return console.error(err);
  console.log("Callback result:", res);
});

// Callback types: success-first (err, res) and simple handlers shown above

// ---------- CALLBACK HELL (nested callbacks) ----------
function step1(cb){ setTimeout(()=>cb(null,"one"),200); }
function step2(prev, cb){ setTimeout(()=>cb(null, prev+"->two"),200); }
function step3(prev, cb){ setTimeout(()=>cb(null, prev+"->three"),200); }

step1((e,r1)=>{
  if(e) return console.error(e);
  step2(r1,(e,r2)=>{
    if(e) return console.error(e);
    step3(r2,(e,r3)=>{
      if(e) return console.error(e);
      console.log("Callback hell result:", r3);
    });
  });
});

// ---------- PROMISES (states: pending, fulfilled, rejected) ----------
function fetchDataPromise(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) resolve({ id, value: "promise-data" });
      else reject(new Error("invalid id"));
    }, 300);
  });
}

// Promise chaining with .then() and .catch()
fetchDataPromise(2)
  .then(res => {
    console.log("Promise fulfilled:", res); // fulfilled
    return fetchDataPromise(res.id + 1);    // return another promise
  })
  .then(res2 => console.log("Chained result:", res2))
  .catch(err => console.error("Promise rejected:", err)); // handles any rejection

// .then() vs .then(res => ...): .then() with no args is a no-op; provide handler to consume value. 

// ---------- ASYNC / AWAIT (paired with Promises) ----------
async function runAsyncFlow() {
  try {
    const a = await fetchDataPromise(3); // waits for fulfillment
    console.log("Async/await got:", a);
    const b = await fetchDataPromise(a.id + 1);
    console.log("Async/await chained:", b);
  } catch (err) {
    console.error("Async/await error:", err);
  }
}
runAsyncFlow();

// ---------- Comparison helper (prints summary) ----------
function compare() {
  console.table([
    { Approach: "Callbacks", Readability: "Low (nested)", ErrorHandling: "Manual", UseCase: "Simple or legacy APIs" },
    { Approach: "Promises", Readability: "Medium", ErrorHandling: ".catch()", UseCase: "Composing async ops" },
    { Approach: "Async/Await", Readability: "High", ErrorHandling: "try/catch", UseCase: "Sequential async logic" }
  ]);
}
setTimeout(compare, 1500);
