# 11 - What is a call site, and what is a stack trace?

**Q:** People say "look at the call site" and "read the stack trace". What are they actually pointing at?

**A:** A **call site** is the exact place a function was called: file, line, and column. A **stack trace** is a snapshot of the frames that were on the call stack at the moment it was captured, top frame first. The trace is taken when the `Error` is created, not when you read `.stack`.

**What the demo proves**
- The frames come back top first, and the top frame is the one that was running.
- The same function called from two places produces two different traces: the only difference is the call site below it.
- A trace read much later, from a deeper call, still points at where it was captured.
- `Error.stackTraceLimit` caps how many frames are kept, so a short trace is a limit, not an empty stack.
- Every frame carries a position: file, line, and column.

**Run:** `node 11-call-site-and-stack-trace/index.js`

**Sources:** [MDN — Error.prototype.stack](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/stack), [MDN — Call stack](https://developer.mozilla.org/en-US/docs/Glossary/Call_stack), [V8 — Stack trace API](https://v8.dev/docs/stack-trace-api), [Node — --enable-source-maps](https://nodejs.org/api/cli.html#--enable-source-maps), [TC39 — Source map format](https://tc39.es/ecma426/)
