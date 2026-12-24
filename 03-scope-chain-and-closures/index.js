'use strict';

// A closure is a function plus the lexical environment it was created in.
// It captures the binding, not a snapshot of the value.

// 1. The same factory produces independent state, because each call makes a new environment.
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const first = makeCounter();
const second = makeCounter();
console.log('1 two counters are independent:', first(), first(), first(), '|', second());

// 2. It reads the binding, so a write after the closure was created is visible to it.
function makeReader() {
  let value = 1;
  const read = () => value;
  value = 2;
  return read;
}
console.log('2 reads the binding, not a snapshot:', makeReader()());

// 3. Each call to the outer function creates a separate environment.
function makeAdder(n) { return x => x + n; }
const add10 = makeAdder(10);
const add100 = makeAdder(100);
console.log('3 separate environments:', add10(5), add100(5));

// 4. var has one binding for the whole loop, let has one per iteration.
function withVar() {
  const fns = [];
  for (var i = 0; i < 3; i++) fns.push(() => i);
  return fns.map(f => f());
}
function withLet() {
  const fns = [];
  for (let i = 0; i < 3; i++) fns.push(() => i);
  return fns.map(f => f());
}
console.log('4 var shares one binding:', withVar(), ' let makes one per iteration:', withLet());

// 5. The environment stays alive as long as something still references it.
let kept = null;
function leaky() {
  const big = { data: new Array(1000).fill('x') };
  kept = () => big.data.length;
}
leaky();
console.log('5 environment kept alive by the closure:', kept());

// 6. The same mechanism is how a module hides its internals: closure is encapsulation.
const counterModule = (() => {
  let count = 0;
  return {
    increment() { count += 1; return count; },
    get value() { return count; }
  };
})();
counterModule.increment();
counterModule.increment();
console.log('6 private state via closure:', counterModule.value, '| count reachable from outside?', 'count' in counterModule);

// 7. The scope chain is searched upward, never downward.
const globalValue = 'global';
function outer() {
  const outerValue = 'outer';
  function inner() {
    return [globalValue, outerValue, typeof innerValue].join(' / ');
  }
  return inner();
}
console.log('7 chain lookup:', outer());
