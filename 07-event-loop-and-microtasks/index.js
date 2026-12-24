'use strict';

// Synchronous code runs first, then microtasks, then the next macrotask.
// A promise callback is a microtask, not a "callback queue" item.

console.log('1 sync');

setTimeout(() => console.log('5 setTimeout 0'), 0);

Promise.resolve().then(() => console.log('3 promise then'));

queueMicrotask(() => console.log('4 queueMicrotask'));

console.log('2 sync end');

// The whole microtask queue drains before the timer, even a 0ms one
setTimeout(() => {
  console.log('6 timeout runs after every microtask above');
}, 0);

// Await is a microtask boundary too
async function demo() {
  console.log('7 async body before await');
  await null;
  console.log('9 after await');
}
demo();
console.log('8 sync after calling demo');
