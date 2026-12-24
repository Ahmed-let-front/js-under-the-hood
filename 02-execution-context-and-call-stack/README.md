# 02 - What actually happens when a function runs?

**Q:** I said every call creates an execution context. What is inside it, and when is it built?

**A:** A call pushes a new execution context on the call stack. It is built in two phases: **creation** (names are reserved, before a single line runs) and **execution** (values are assigned as the lines run). It holds three things: the **variable environment** (bindings from `var` and function declarations), the **lexical environment** (bindings from `let`, `const` and `class`, plus the outer reference that makes the scope chain), and the **`this` binding**. When the function returns, the context is popped and its locals are gone.

A **binding** is a name plus the value it currently points at, not a copy of the value. The most famous binding is `this`, and it is the only one that is not looked up on the chain.

**What the demo proves**
- `outer` calls `inner` and resumes exactly where it left off: the stack is a stack.
- A parameter is readable on the first line, because it is bound in the creation phase.
- A `var` declared further down prints `undefined` on the first line, for the same reason.
- Two calls to the same function get two separate contexts: `call 1: 1` and `call 2: 1`.
- The outer reference walks outward: `b` reaches `inA` because of where it was written, not who called it.
- Two chains share the name "inheritance" and share nothing else: the scope chain resolves **names**, the prototype chain resolves **properties**, and `Object.hasOwn(dog, 'speak')` is `false` while `'speak' in dog` is `true`.
- `this` is on neither chain: a detached method throws `TypeError` even though it can still reach `obj` by name.
- At classic-script top level, `var` lands in the **object environment record** (a property of `globalThis`) and `let` lands in the **declarative one** (not a property). Inside a Node module or an ES module, top-level code is not global scope, so neither does.
- A `catch` parameter gets its own record, so shadowing `var e` with `catch (e)` leaves the outer `e` untouched; the same holds for a block that shadows a `let`.

**Run:** `node 02-execution-context-and-call-stack/index.js`
