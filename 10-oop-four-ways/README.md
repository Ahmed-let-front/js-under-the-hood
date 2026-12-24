# 10 - Four ways to do OOP in JavaScript, and which one front-end code uses

**Q:** JavaScript has classes now, but people still write factory functions. What are the actual options, and does the choice matter?

**A:** Four. A factory function, a constructor function with `new`, a `class`, and `Object.create`. They all produce an object with the same public API. What differs is where privacy comes from and where the methods live.

| Way | Privacy | Methods | `instanceof` |
| --- | --- | --- | --- |
| factory function | closure, genuinely private | one copy per object | no |
| constructor + `new` | none, `_balance` is a convention | shared on the prototype | yes |
| `class` | `#` fields, enforced by the parser | shared on the prototype | yes |
| `Object.create` | none | shared on the prototype you pass | no |

**What the demo proves**
- All four produce an object with `deposit` and `balance`.
- The constructor's `_balance` is reachable from outside; the class's `#balance` is not even in `Object.keys`.
- `typeof` on a class is `'function'`, and its methods are on `prototype`: a class is sugar over the constructor form.
- `Object.getPrototypeOf` on an `Object.create` result is the exact object that was passed in.
- `extends Error` gives a failure a name and a status and still satisfies `instanceof Error`.
- A regular function inside a method gets its own `this` (undefined in strict mode); an arrow keeps the method's `this`, and `call` cannot rebind it.

**Which one gets used:** in the ecosystem, `class`. Every library exposes one, a Web Component is `class X extends HTMLElement`, and `extends Error` is a class. In React application code, the function: a component is a function and a hook is a factory function. The library layer is class-based, the layer you write is function-based.

**Run:** `node 10-oop-four-ways/index.js`
