# 01 - Why does `var` give `undefined` while `let` throws?

**Q:** If both are hoisted, why does `var` print `undefined` and `let` explode?

**A:** They are hoisted differently. `var` is reserved in the creation phase with the value `undefined`, so reading it early is legal and gives you a useless value. `let` and `const` are also reserved, but they are left **uninitialised**. Reading them between the top of the scope and the declaration line throws `ReferenceError`. That window is the Temporal Dead Zone.

**What the demo proves**
- `var` before its line: `undefined`, no error.
- A function declaration can be called before its line: it is hoisted whole.
- A function expression behaves like `var`: the name exists, the function does not yet.
- `let` before its line: `ReferenceError`, and the TDZ ends exactly at the declaration.
- A closure created before the declaration works once the value is assigned: the TDZ is about when you read, not about who is allowed to.

**Run:** `node 01-hoisting-and-tdz/index.js`
