'use strict';

// The rule: after every task, the microtask queue is drained until it is empty.
// Microtasks queued *during* that drain are drained too. Nothing else runs in between.

const log = [];

setTimeout(() => {
  console.log('macrotask (setTimeout 0) ran after', log.length, 'microtasks');
}, 0);

function hop(n) {
  log.push(n);
  if (n < 5) {
    Promise.resolve().then(() => hop(n + 1));
  } else {
    console.log('microtask chain finished, log =', log.join(' -> '));
  }
}

Promise.resolve().then(() => hop(1));
console.log('sync end');
