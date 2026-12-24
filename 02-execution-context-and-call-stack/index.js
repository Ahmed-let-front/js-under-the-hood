'use strict';

// Every call creates a new execution context and pushes it on the call stack.
// The context is popped when the function returns.

function inner() {
  console.log('  inner: its own context');
}

function outer() {
  console.log(' outer: before calling inner');
  inner();
  console.log(' outer: after inner returned');
}

console.log('global: start');
outer();
console.log('global: end');

// A context holds: variable environment, scope chain, and this.
// The variable environment is built in the creation phase, before any line runs.
function withLocals(greeting) {
  console.log(' first line sees the parameter:', greeting);
  console.log(' first line sees a later var:', typeof later);
  var later = 'assigned on its own line';
  console.log(' after that line:', later);
}
withLocals('from the argument');

// Every call gets its own context, so locals never leak between calls.
function counter() {
  let n = 0;
  n++;
  return n;
}
console.log('call 1:', counter(), 'call 2:', counter());

// The outer reference: every environment record points at the one it was created in.
function a() {
  const inA = 'A';
  function b() { return inA; }   // nothing called inA here
  return b();
}
console.log('outer reference walks out to a:', a());

// Two chains with the same name and different machinery.
const outerName = 'outer';
function show() { return outerName; }
console.log('scope chain resolves a name:', show());

const animal = { speak() { return 'sound'; } };
const dog = Object.create(animal);
console.log('prototype chain resolves a property:', dog.speak(), '| in:', 'speak' in dog, '| owns it:', Object.hasOwn(dog, 'speak'));

// this is not looked up on either chain: it comes from the call.
const obj = { name: 'obj', method() { return this.name; } };
const detached = obj.method;
try { detached(); } catch (e) { console.log('detached this:', e.name); }

// var and let at classic-script top level land in different records.
const vm = require('vm');
vm.runInThisContext('var scriptVar = 1; let scriptLet = 2;');
console.log('classic script var becomes a globalThis property:', 'scriptVar' in globalThis);
console.log('classic script let does not:', 'scriptLet' in globalThis);

// A catch parameter and a block open their own declarative record.
var shadowVar = 'outer';
try { throw new Error('inner'); } catch (shadowVar) { console.log('inside catch:', shadowVar.message); }
console.log('after catch, the var is untouched:', shadowVar);

let shadowLet = 'outer';
{ let shadowLet = 'inner'; console.log('inside block:', shadowLet); }
console.log('outside block:', shadowLet);
