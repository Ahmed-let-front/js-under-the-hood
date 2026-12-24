# 04 - What is `this`, and why is it different inside an arrow?

**Q:** I said `this` depends on the caller. Is that all of it?

**A:** No. There are five cases, and two of them are where most bugs live.

| How the function is called | What `this` is |
| --- | --- |
| `obj.method()` | `obj` |
| plain `fn()` in sloppy mode | the global object |
| plain `fn()` in strict mode | `undefined` |
| `fn.call(x)` / `fn.apply(x)` / `fn.bind(x)` | `x` |
| `new Fn()` | the fresh object being created |
| arrow function | no `this` of its own, inherits from where it was written |

**What the demo proves**
- Detaching a method loses the object, and under `'use strict'` you get a `TypeError` instead of a silent `undefined`.
- `call` and `bind` set it explicitly.
- `new` points `this` at the new object.
- An arrow written inside a method still sees the method's `this`.
- `arguments` is array-like: it has `length`, but no `map`, because it does not inherit from `Array.prototype`.
- An arrow has no `arguments` of its own; it reads the enclosing function's.

**Run:** `node 04-this-and-arguments/index.js`
