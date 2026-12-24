'use strict';

// A microtask that queues another microtask never yields.
// The queue is only empty when the chain ends, so timers wait.

let count = 0;
let timerFired = false;

setTimeout(() => {
  timerFired = true;
}, 0);

function spin() {
  count += 1;
  if (count < 200000) {
    Promise.resolve().then(spin);
  } else {
    console.log('stopped the chain after', count, 'microtasks');
    console.log('did the 0ms timer fire in the meantime?', timerFired);
    console.log('that is why a self-feeding microtask can freeze a page');
  }
}

Promise.resolve().then(spin);
