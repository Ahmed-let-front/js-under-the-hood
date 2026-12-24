'use strict';

// A stack trace is a photograph of the call stack, taken when an Error is created.
// It records the frames that were on the stack at that instant, top frame first.

function frameName(line) {
  const m = line.match(/at ([^\s(]+)/);
  return m ? m[1] : '<anonymous>';
}

function trace() {
  return new Error().stack
    .split('\n')
    .slice(1)                       // drop the "Error" line itself
    .map((l) => l.trim())
    .map(frameName);
}

function c() { return trace(); }
function b() { return c(); }
function a() { return b(); }

// 1-2: top frame first, and it is the frame that was running
const frames = a();
console.log('1 first three frames, top first:', frames.slice(0, 3).join(' <- '));
console.log('2 the top frame is where it was captured:', frames[0]);

// 3-4: the same function called from two places gives two different traces
function whereAmI() { return trace().slice(0, 3).join(' <- '); }
function first() { return whereAmI(); }
function second() { return whereAmI(); }
console.log('3 from first() :', first());
console.log('4 from second():', second());

// 5: captured, not observed. The trace is fixed when the Error is created.
function later() {
  const err = new Error();
  return () => frameName(err.stack.split('\n')[1].trim());
}
const readLater = later();
function deeper() { return readLater(); }
console.log('5 read from deeper(), still points at the capture:', deeper());

// 6: the number of frames kept is a limit, not the whole stack
const keep = Error.stackTraceLimit;
Error.stackTraceLimit = 2;
console.log('6 frames kept with Error.stackTraceLimit = 2:', trace().length);
Error.stackTraceLimit = keep;

// 7: a frame carries the position of the call, column included
const line = new Error().stack.split('\n')[1].trim();
console.log('7 a frame is file:line:column ->', /:\d+:\d+\)?$/.test(line));
