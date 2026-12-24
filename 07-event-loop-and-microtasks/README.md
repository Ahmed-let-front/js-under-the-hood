# 07 - If JavaScript is single-threaded, why does the page not freeze?

**Q:** One thread, one line at a time, so a `fetch` should block everything. It does not. Why?

**A:** Because the engine does not wait. Long work is handed to the host (the browser or Node), the stack keeps running, and the result comes back through a queue that the event loop drains when the stack is empty. There are **two** queues, not one:

- **Microtasks**: promise callbacks, `queueMicrotask`, the code after an `await`.
- **Macrotasks**: timers, I/O, user events.

After every task, the entire microtask queue is drained before the next macrotask runs.

**What the demo prints, in order**

```
1 sync
2 sync end
7 async body before await
8 sync after calling demo
3 promise then
4 queueMicrotask
9 after await
5 setTimeout 0
6 timeout runs after every microtask above
```

Read it twice: the async function body starts before the promise callback, its `await` resumes after the promise and the microtask, and the timer is last even though it was scheduled with `0`.

**Why microtasks exist at all:** see [09](../09-microtasks-in-depth).

**Run:** `node 07-event-loop-and-microtasks/index.js`
