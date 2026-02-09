// Helper: delay for N ms
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* =========================
   Task 01: Iterating with Async/Await
   ========================= */
async function iterateWithAsyncAwait(values) {
  for (const value of values) {
    await delay(1000);
    console.log(value);
  }
}

/* =========================
   Task 02: Awaiting a Call
   (Simulated API fetch)
   ========================= */
function fakeApiCall(data, shouldFail = false, ms = 1000) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error("Network error"));
      else resolve({ ok: true, data });
    }, ms);
  });
}

async function awaitCall() {
  const response = await fakeApiCall({ message: "Hello from API" }, false, 1000);
  console.log("API data:", response.data);
}

/* =========================
   Task 03: Handling Errors with Async/Await
   (Modify awaitCall to be safe)
   ========================= */
async function awaitCallWithErrorHandling(shouldFail = false) {
  try {
    const response = await fakeApiCall({ message: "Hello from API" }, shouldFail, 1000);
    console.log("API data:", response.data);
  } catch (err) {
    console.error("Sorry, we couldn’t fetch the data right now. Please try again later.");
    // Optional: for debugging
    // console.error("Debug:", err);
  }
}

/* =========================
   Chaining Async/Await (part of Task 03 block)
   ========================= */
async function stepOne() {
  await delay(1000);
  console.log("Step 1 done");
}
async function stepTwo() {
  await delay(1000);
  console.log("Step 2 done");
}
async function stepThree() {
  await delay(1000);
  console.log("Step 3 done");
}

async function chainedAsyncFunctions() {
  await stepOne();
  await stepTwo();
  await stepThree();
  console.log("All steps completed");
}

/* =========================
   Task 04: Awaiting Concurrent Requests
   ========================= */
async function concurrentRequests() {
  const [res1, res2] = await Promise.all([
    fakeApiCall({ id: 1, name: "First result" }, false, 1200),
    fakeApiCall({ id: 2, name: "Second result" }, false, 800),
  ]);

  console.log("Combined results:", [res1.data, res2.data]);
}

/* =========================
   Task 05: Awaiting Parallel Calls
   (Real fetch version + fallback simulation)
   ========================= */

// Real fetch version (works in browser; in Node 18+ fetch exists by default)
async function parallelCalls(urls) {
  const responses = await Promise.all(
    urls.map(async (url) => {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Request failed (${res.status}) for ${url}`);
      return res.json(); // change to res.text() if not JSON
    })
  );

  console.log("All responses:", responses);
  return responses;
}

// If you don't want real network calls, use this simulated parallel version:
async function parallelCallsSimulated(urls) {
  const results = await Promise.all(
    urls.map((url, i) => fakeApiCall({ url, index: i, ok: true }, false, 400 + i * 200))
  );

  const data = results.map((r) => r.data);
  console.log("All simulated responses:", data);
  return data;
}


