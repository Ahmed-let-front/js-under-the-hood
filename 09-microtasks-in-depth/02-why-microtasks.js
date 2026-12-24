'use strict';

// Why promises get a queue of their own:
// a promise callback usually finishes work the rest of the app already depends on.
// If it waited behind timers and I/O, the app could observe a half-updated state.

let state = { clicks: 0, label: 'idle' };

function handleClick() {
  state = { ...state, clicks: state.clicks + 1 };

  Promise.resolve().then(() => {
    state = { ...state, label: 'updated in the microtask' };
    console.log('3 microtask set the label, clicks =', state.clicks);
  });

  setTimeout(() => {
    console.log('4 timer saw label =', state.label);
  }, 0);

  console.log('1 handler finished, label =', state.label);
}

handleClick();
console.log('2 sync code after the handler');
