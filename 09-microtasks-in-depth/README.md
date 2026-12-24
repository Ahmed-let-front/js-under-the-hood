# 09 - Why do promises get their own queue?

**Q:** If everything goes through the event loop, why does a promise run before a `setTimeout` with zero delay? And why did the language need a second queue at all?

**A:** Because not all callbacks are equal. A promise callback usually finishes work the app already depends on: the data behind a screen, the result of a save, the value a component is waiting for. Timers and I/O are "next task" work. If promise callbacks waited behind them, a single queued timer could run before the promise that was supposed to have settled first, and the app would observe a half-updated state.

So the spec gives promises a **microtask** queue with higher priority than the normal task queue.

## The rule: don't stop the train

After every task, the engine drains the microtask queue **until it is empty**. Microtasks queued while draining are drained too. Nothing else runs in between: no timer, no render, no input event.

The queue is not "one microtask per turn". The whole train leaves the station before anything else moves.

```
task runs
  └─ microtasks: a, b, c ... and anything they queue
     └─ only when empty: next task
```

## What each file shows

**`01-drain-to-empty.js`** — a microtask that queues another microtask, five deep. All five run before the `0ms` timer:

```
sync end
microtask chain finished, log = 1 -> 2 -> 3 -> 4 -> 5
macrotask (setTimeout 0) ran after 5 microtasks
```

**`02-why-microtasks.js`** — the reason in code. A handler updates state and a promise finishes the update. Sync code sees the old label, the microtask sets the new one, and the timer that runs afterwards sees the finished state:

```
1 handler finished, label = idle
2 sync code after the handler
3 microtask set the label, clicks = 1
4 timer saw label = updated in the microtask
```

That last line is the whole argument: by the time any other task observes the app, the promise has already finished its work.

**`03-starvation.js`** — the same rule turned into a hazard. A microtask that queues another microtask never lets the queue empty, so the `0ms` timer never fires, even after 200,000 microtasks:

```
stopped the chain after 200000 microtasks
did the 0ms timer fire in the meantime? false
```

On a real page that means no render, no input, no timer: a frozen tab. It is the same mechanism that makes promises fast, with no pause to yield.

## Run

```
node 09-microtasks-in-depth/01-drain-to-empty.js
node 09-microtasks-in-depth/02-why-microtasks.js
node 09-microtasks-in-depth/03-starvation.js
```

## Sources

- MDN, *Using microtasks in JavaScript with queueMicrotask()* — https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide
- MDN, *In depth: Microtasks and the JavaScript runtime environment* — https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide/In_depth
- MDN, *JavaScript execution model* — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model
- Jake Archibald, *Tasks, microtasks, queues and schedules* — https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/
