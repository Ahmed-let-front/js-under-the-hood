# JavaScript Under The Hood

> JavaScript is a high-level, prototype-based object-oriented, multi-paradigm, interpreted or just-in-time compiled, dynamic, single-threaded, garbage-collected programming language with first-class functions and a non-blocking event loop concurrency model.

That sentence is usually memorised and never explained. This repo takes it apart, one clause at a time, and proves each claim with code you can run.

Everything below was checked by running it. The folders in this repo hold the runnable versions.

**Contents**

1. [Why is it called JavaScript?](#1-why-is-it-called-javascript)
2. [High-level](#2-high-level)
3. [Prototype-based object-oriented](#3-prototype-based-object-oriented)
4. [Multi-paradigm](#4-multi-paradigm)
5. [Interpreted or just-in-time compiled](#5-interpreted-or-just-in-time-compiled)
6. [Dynamic](#6-dynamic)
7. [Single-threaded](#7-single-threaded)
8. [Garbage-collected](#8-garbage-collected)
9. [First-class functions](#9-first-class-functions)
10. [Non-blocking event loop concurrency model](#10-non-blocking-event-loop-concurrency-model)
11. [The engine: stack and heap](#11-the-engine-stack-and-heap)
12. [The execution context](#12-the-execution-context)
13. [Scope and the scope chain](#13-scope-and-the-scope-chain)
14. [Memory management](#14-memory-management)
15. [`this` and `arguments`](#15-this-and-arguments)
16. [Tasks, microtasks, and why promises skip the line](#16-tasks-microtasks-and-why-promises-skip-the-line)

- [Resources](#resources)

---

## 1. Why is it called JavaScript?

**HTML** is the document the browser displays: the headings, the paragraphs, the links, the images, and the structure that holds them together. The name is literal, **HyperText Markup Language**: *hypertext* because one document can link to another, *markup* because you wrap plain text in tags that say what each part is, and *language* because it has a grammar. It was built to carry documents across the internet, and it contains no logic at all, which was fine while a page was a document and nothing more.

Then pages wanted to move. Netscape wanted a language for the browser, to make the web **interactive**, and they wanted it small: something a designer could drop into a page to check a form or swap an image, not a general-purpose application language. They gave the job to an employee named **Brendan Eich**, and he wrote it in **ten days**.

Ten days explains a lot about the language: it was small, it had quirks, and some of those quirks are still here because the web cannot break. That principle has a name, **"don't break the web"**: if millions of pages depend on a behaviour, the behaviour stays, even when it was a mistake.

The name is pure marketing. It started as **Mocha**, became **LiveScript**, and ended up as **JavaScript** because Java was hot at the time. It has no technical relationship with Java.

Then the story gets silly. Microsoft shipped its own dialect, **JScript**, inside Internet Explorer. The joke people tell is that a spy carried a copy across from Netscape; the boring truth is that the two implementations drifted until writing one script that worked in both browsers meant writing it twice. The fix was not a spy, it was a standards body: **Ecma International** pinned the language down as **ECMAScript**, and every browser had to follow the same document.

Two of those kept-for-compatibility quirks you can check right now:

```js
console.log(typeof null); // 'object' - null is not an object, but it was, once
console.log(0.1 + 0.2);   // 0.30000000000000004 - IEEE 754 floating point, not a JS bug
```

**Source:** [MDN — JavaScript execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)

---

## 2. High-level

Programming languages split into two families.

**Low-level** languages (assembly) are close to the hardware:

- the code is almost a literal translation of machine code (`MOV`, `ADD`)
- you manage memory yourself: you decide where a value lives and when it is freed
- every CPU has its own **instruction set architecture** (ISA), so the same source can fail on another CPU: instructions that exist on Intel do not exist on ARM
- every CPU has its own **registers** and its own **memory map**, so a value written to a register or an address that exists on one chip may not exist on another

**High-level** languages (JavaScript) are close to human language:

- the code needs real translation, so it is slower than hand-written machine code
- **memory management is automatic**: the engine decides where values live and frees them for you
- the engine hides the hardware, so the same code runs on any device

That is what "high-level" buys you: you stop writing for one processor and start writing for a problem.

```js
// No allocation calls, no free(), no register names.
const titles = ['Alien', 'Arrival'].map(t => t.toUpperCase());
console.log(titles); // [ 'ALIEN', 'ARRIVAL' ]
```

**Sources:** [MDN — Language overview](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Language_overview), [MDN — Memory management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management)

---

## 3. Prototype-based object-oriented

To understand the name, follow the history.

**Imperative** code is a list of commands: open this, store that, close this. In assembly a loop is a jump instruction, a `GOTO` back to a label, and every piece of data sits next to every other piece. Change one thing anywhere and you can break something far away. This is the "spaghetti code" era.

**Procedural / functional** code introduced **scope** and **functions**: a function takes arguments and does one job, so data stops leaking into everything else. That is what makes code scale: you can change a function without reading the whole program, and it is the **O in SOLID**: open for extension, closed for modification. The remaining problem is shared state: the data the whole program needs still ends up in a global scope, where any function can modify it.

**Object-oriented** code solved that by binding data and behaviour into one unit. A car is a thing with **properties** (colour, width) and **methods** (drive), and its state lives with it. Four pillars make it work: **encapsulation** (state and the code that touches it live together), **abstraction** (a simple interface over a complicated inside), **inheritance** (reuse instead of repetition), and **polymorphism** (one interface, several behaviours).

The word **oriented** is the point of the shift: you stop asking "which command do I run next" and start asking "which object does this".

### The four pillars, and which one actually carries front-end code

Those four pillars are usually taught as four equal columns. They are not equal, and treating them as equal is why people can recite them and still not see them in their own code.

| Pillar | What it means | Where you meet it |
| --- | --- | --- |
| **Encapsulation** | state and the methods that change it live together, and the inside is not reachable from outside | component props vs internal state, a hook, a module |
| **Abstraction** | you see what it does, not how it does it | a function signature, a component's props |
| **Inheritance** | reuse the behaviour of a parent | `class Dog extends Animal`, `extends Error` |
| **Polymorphism** | the same call, different behaviour per object | `.map(fn)`, anything with a `toString`, components that take the same props |

**Encapsulation is the one that matters most in front-end code**, and the reason is not philosophical: every unit you write is a boundary.

- A React component's **props are its public API**. Everything else it holds is private state, and nothing outside can reach it.
- A custom **hook** is encapsulation with a nicer name: the details are hidden and the caller gets one function back.
- A **module** exports three names and keeps the other forty private.
- A **closure** is the oldest form of it in JavaScript: a scope nothing outside can reach.

The relationship between the first two pillars is easy to say backwards, so here it is precisely: **abstraction is the goal, encapsulation is the mechanism, and the public API is the result.** Encapsulation hides the internal state; what stays visible is the abstraction the rest of the code depends on. "Encapsulation creates abstraction" is close, but the version that survives an interview is: it hides the internals and exposes a small public API, and that API is the abstraction.

Inheritance is the weakest of the four here. React dropped class components for hooks, deep hierarchies are what people mean by "inheritance hell", and composition replaced most of it. The one place you will genuinely write `extends` is an error class.

### The four ways to do OOP in JavaScript

The same account, written four ways. All four run. The differences are where privacy comes from and where the methods live.

**1. Factory function.** Privacy comes from the closure, not from the language.

```js
function createAccount(owner) {
  let balance = 0;                        // unreachable from outside
  return {
    owner,
    deposit(n) { return (balance += n); },
    get balance() { return balance; }
  };
}
```

No `new`, no `this`, no `instanceof`. Composes easily, because a factory returns a plain object you can merge into another one.

**2. Constructor function with `new`.** Methods go on the prototype, so they are shared instead of copied into every instance.

```js
function Account(owner) {
  this.owner = owner;
  this._balance = 0;                      // a naming convention, nothing more
}
Account.prototype.deposit = function (n) { return (this._balance += n); };
```

`instanceof` works. Privacy does not: `_balance` is an ordinary property, and anything can write it.

**3. `class`.** The same mechanism with better syntax, plus two things that are genuinely new.

```js
class BankAccount {
  #balance = 0;                           // actually private
  constructor(owner) { this.owner = owner; }
  deposit(n) { return (this.#balance += n); }
  get balance() { return this.#balance; }
}
```

`typeof BankAccount` is `'function'`, and `deposit` still lives on `BankAccount.prototype`. The `class` keyword is sugar over version 2, and the prototype chain underneath is the same one.

The `#` field is the real addition, and it is enforced by the **parser**, not at runtime. Writing it from outside the class does not throw while running, it refuses to compile:

```js
class BankAccount { #balance = 0; }
const a = new BankAccount();
console.log(a.#balance);
// SyntaxError: Private field '#balance' must be declared in an enclosing class
```

**4. `Object.create`.** No constructor at all: you hand it the prototype directly.

```js
const accountProto = {
  deposit(n) { return (this._balance += n); },
  get balance() { return this._balance; }
};
const a = Object.create(accountProto);
a._balance = 0;
```

`Object.create(null)` builds an object with no prototype at all, which is the right shape for a dictionary: no `constructor`, no `toString`, and nothing to pollute.

**Which one actually gets used.** This is easy to over-correct, so here it is precisely: **in the JavaScript ecosystem, `class` is the default.** Every library you install hands you one. `new Map()`, `new IntersectionObserver()`, `new THREE.Mesh()`, a Mapbox map, a Supabase or Stripe client. A Web Component is `class X extends HTMLElement`. `extends Error` is a class. ES6 added the keyword because everyone was already faking it with constructor functions, and the ecosystem kept going in that direction.

**In React application code, the function won.** A component is a function, a hook is a function, and what a hook returns is a factory's public API. You can finish a whole React project without writing a single `class`, and most people do.

Both statements are true, and the useful skill is knowing which layer you are in: **the library layer is class-based, the application layer you write is function-based.** Say it that way and nobody can catch you out.

One caveat, because "front-end is functions now" is not the whole truth either: that holds for React and for Vue 3's composition API, where application code is functions. **Angular application code is classes.** So the accurate sentence is: React and Vue 3 are function-based at the application layer, Angular is class-based, and the libraries underneath all of them are classes.

And name the pattern properly. A factory that keeps state is not just a factory: it is the **module pattern**, and the thing doing the work is the closure. Saying "module pattern" in an interview is the difference between having memorised the list and having understood it. `Object.create` stays inside libraries and code that needs a prototype-free map, and constructor functions with `new` are history you read rather than write.

### What a class is actually made of

```js
class HttpError extends Error {
  #status;
  static fromResponse(message, status) { return new HttpError(message, status); }
  constructor(message, status) {
    super(message);                       // must run before this
    this.name = 'HttpError';
    this.#status = status;
  }
  get status() { return this.#status; }
}
```

- the **constructor** runs on `new`
- **prototype methods** are shared by every instance
- **`static`** members belong to the class object itself, not to instances
- **`#` fields** are private, enforced by the parser
- **getters** look like properties and run code

`extends Error` is the one inheritance you will write in real code, because it is how a failure gets a name and a status the rest of the app can branch on.

### How to say this out loud

If you have thirty seconds, this is the whole section. Read it once, then put it in your own words.

> OOP binds state and behaviour into one unit. The four pillars are encapsulation, abstraction, inheritance and polymorphism, and they are not equal. Encapsulation is the one that matters most in front-end code, because it hides the internal state and exposes a small public API, and that API is the abstraction the rest of the code depends on: a component's props, a hook's return value, a module's exports. Inheritance is the weakest of the four here; the only place I write `extends` is an error class. JavaScript gives you four ways to build the same object: a factory function with a closure, a constructor with `new`, a `class`, and `Object.create`. All of them end up on the prototype chain except the factory, which uses a closure instead. `class` is the dominant form in the ecosystem, because every library I import exposes one and a Web Component is `class X extends HTMLElement`; in React application code the function won, and a hook is a factory function.

**Sources:** [MDN — Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes), [MDN — Private elements](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements), [MDN — `Object.create()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/create)

### Inheritance: classes vs prototypes

Inheritance exists so you do not write the same code twice. There are two ways to get it.

**Classes** are the more familiar form. The relationship is fixed when the code is compiled: the object points at its class, and methods are resolved through the class's table. Nothing is copied into the instance.

**Prototypes** are how JavaScript does it. Every object has a hidden link to another object, its prototype. When you read a property that the object does not own, the engine follows that link. The link lives on the object itself and is resolved at read time, which makes it **live**: change the prototype and every object that points at it changes immediately.

```js
class Animal {
  constructor(name) { this.name = name; }
  speak() { return this.name + ' speaks'; }
}
class Dog extends Animal {}

const dog = new Dog('rex');
console.log(dog.speak());                    // 'rex speaks'
console.log(Object.keys(dog));               // [ 'name' ] - the method was never copied
console.log(Object.hasOwn(dog, 'speak'));    // false - it lives on the chain
```

And the part that only prototypes can do:

```js
function Proto() {}
Proto.prototype.hello = () => 'hello';
const a = new Proto();
console.log(a.hello());            // 'hello'
Proto.prototype.hello = () => 'changed';
console.log(a.hello());            // 'changed' - the link is live, not a copy
```

**Source:** [MDN — Inheritance and the prototype chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain)

---

## 4. Multi-paradigm

A **paradigm** is the style you use to write logic. JavaScript does not force one: imperative, functional and object-oriented code all work in the same file.

```js
const movies = [{ title: 'Alien', rating: 8.5 }, { title: 'Arrival', rating: 7.9 }];

// imperative: say how, step by step
const titles = [];
for (let i = 0; i < movies.length; i++) titles.push(movies[i].title);

// functional: say what, with pure transformations
const titles2 = movies.map(m => m.title);

// object-oriented: say who
class Watchlist {
  #items = [];
  add(movie) { this.#items.push(movie); return this; }
  titles() { return this.#items.map(m => m.title); }
}

console.log(titles, titles2, new Watchlist().add(movies[0]).titles());
```

That flexibility is a feature and a trap: the same file can contain three styles, and consistency becomes your job.

**Sources:** [MDN — Language overview](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Language_overview), [MDN — Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)

---

## 5. Interpreted or just-in-time compiled

It is neither, and both.

- An **interpreter** translates and runs line by line.
- A **compiler** translates the whole file ahead of time into a portable artifact, then you run it.

JavaScript engines do a hybrid: they compile fast to something cheap, run it immediately, and recompile the hot parts properly while the program is already running. That is **JIT**.

The pipeline:

1. **Parse** the source into an **AST** (abstract syntax tree). The tree fixes structure, names and operator precedence. It does **not** decide the type of a variable, because types belong to values at runtime.
2. **Compile to bytecode** and start executing it. Bytecode is cheap and fast to produce, so the page starts immediately instead of waiting for a full compile.
3. **Monitor** what runs. Code that runs again and again is "hot".
4. **Optimise** the hot code into machine code, specialised for the types it has actually seen.
5. **Deoptimise** when the assumption breaks: if a function was optimised for strings and starts receiving numbers, the engine throws that version away and falls back to bytecode.

```js
function add(a, b) { return a + b; }

// warm up with numbers: this is what the optimiser specialises on
for (let i = 0; i < 1e6; i++) add(1, 2);

// then break the assumption: the optimised version is discarded
console.log(add('1', '2')); // '12'
```

You can watch that happen: `node --trace-opt --trace-deopt yourfile.js`.

### What the tree actually looks like

The AST is not a metaphor. This line:

```js
let total = price * 2;
```

parses into roughly this shape (simplified from the ESTree format):

```
VariableDeclaration  { kind: "let" }
└── VariableDeclarator
    ├── id:   Identifier      { name: "total" }
    └── init: BinaryExpression { operator: "*" }
              ├── left:  Identifier { name: "price" }
              └── right: Literal    { value: 2 }
```

Four things are settled here, before anything runs: that this is a declaration, that the declared name is `total`, that the expression is a multiplication, and that the multiplication happens before the assignment, because `init` is a child of the declarator.

What is **not** settled is `price`. The tree does not know its type, its value, or whether it exists. That is why the same tree can run twice and produce different results, and why a type error is a runtime event and not a parse error.

The operator precedence is baked into the shape, not resolved later: `a + b * c` and `(a + b) * c` produce two different trees. That is the whole reason a parser exists instead of a list of tokens.

**Sources:** [V8 — Sparkplug](https://v8.dev/blog/sparkplug), [V8 — Maglev](https://v8.dev/blog/maglev)

---

## 6. Dynamic

"Dynamic" and "loosely typed" are two different things, and JavaScript is both.

- **Dynamic typing**: types are checked at runtime, and a variable can hold different types over its life.
- **Weak typing**: the language converts between types implicitly when an operator needs something else.

```js
let value = 1;
console.log(typeof value); // 'number'
value = 'one';
console.log(typeof value); // 'string' - same variable, new type

console.log(1 + '1');   // '11'  - the operator chose string concatenation
console.log('1' - 1);   // 0     - the operator chose numeric subtraction
console.log(0 == '');   // true  - coercion
console.log(0 === '');  // false - no coercion
```

Python is dynamic and strongly typed, which is the clearest proof that the two properties are independent.

**Source:** [MDN — Equality comparisons and sameness](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality)

---

## 7. Single-threaded

One call stack, one thing at a time. A function that runs does not share the CPU with another function.

The consequence is real: a long synchronous task blocks everything, including timers and input.

```js
setTimeout(() => console.log('timer fired'), 0);

const start = Date.now();
while (Date.now() - start < 200) {}   // 200ms of pure CPU, nothing else runs
console.log('busy loop finished after', Date.now() - start, 'ms');

// output order: the loop finishes first, then 'timer fired'
```

The next section explains why that blocking does not apply to a `fetch`.

**Sources:** [MDN — Execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model), [HTML spec — Event loops](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)

---

## 8. Garbage-collected

Memory has a lifecycle: **allocate**, **use**, **release**. In a high-level language the first and last are the engine's job, and the release step is the **garbage collector**.

- Values on the stack (primitives, references) disappear when their execution context is popped.
- Objects on the heap are reclaimed when nothing can reach them any more. The common algorithm is **mark and sweep**: start from the roots, mark everything reachable, sweep the rest.
- Anything reachable from a global is never collected. A global keeps its object alive until the tab closes.

```js
let temp = { big: 'data' };  // reachable
temp = null;                 // now unreachable: the GC may reclaim it
```

**Source:** [MDN — Memory management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management)

---

## 9. First-class functions

Functions are values. They are objects, with one extra ability: they can be called.

```js
const double = n => n * 2;

const apply = (fn, value) => fn(value);        // passed as an argument
console.log(apply(double, 21));                // 42

const makeAdder = a => b => a + b;             // returned from a function
console.log(makeAdder(2)(3));                  // 5

const table = { double };                      // stored in an object
console.log(table.double(4));                  // 8
```

This is the property that makes callbacks, closures, hooks and event handlers possible.

**Source:** [MDN — Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)

---

## 10. Non-blocking event loop concurrency model

If the engine has one thread, how does a 3-second `fetch` not freeze the page?

The engine does not wait. Long work is handed to the **host** (the browser or Node), the **call stack** keeps running, and the result comes back through a queue. When the call stack is empty, the **event loop** takes the next job from the queue.

At runtime you have three parts:

- **the engine**: the call stack, plus the heap
- **the host APIs**: timers, network, DOM events
- **the queues**: where finished work waits

The loop is simple: while the call stack is not empty, keep running. When it is empty, take the next task and push it.

That is the concurrency model: one thread, many waiting jobs, and a queue that keeps them moving in order.

**Sources:** [MDN — Execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model), [HTML spec — Event loops](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops), [Jake Archibald — Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)

---

## 11. The engine: stack and heap

Two regions:

- **the stack**: a memory region holding primitives and the references to objects
- **the heap**: the objects themselves, an unstructured pool of memory

### Two different things called "stack"

The word is used for two things, and mixing them makes every explanation after this one wrong.

- **The stack** (memory): a small, fast, last-in-first-out region. It holds primitives and the references that point into the heap.
- **The call stack** (control): the structure that tracks which functions are currently running. Every call pushes a frame; every return pops it.

They are related but not the same. "The stack holds primitives" is about memory. "The call stack is empty, so the event loop can run the next task" is about control. This README uses the full name whenever it means the second one.

### The call site, and what a stack trace actually is

A **call site** is the exact place where a function was called: file, line, and column. Not where the function is defined, where the call is. The same function called from two places has two call sites, and that difference is the only thing that tells you which one is on the stack.

A **stack trace** is a snapshot of the frames that were on the call stack at the moment it was captured, ordered from the frame that was actually running at the top, down to the frame that started the chain.

A frame is one activation record: the function, its arguments and locals, and the return address it goes back to. The stack is the chain of those records, and a trace is a photograph of the chain at one instant.

Two things follow.

**It is captured, not observed.** A trace exists because something constructed an `Error` or threw one. V8 builds it lazily: the frames are recorded when the `Error` is created, and the string is formatted when you read `.stack`. `Error.stackTraceLimit` decides how many frames are kept, and the default is small. Reading `.stack` later does not walk the stack you are on at that moment. It returns the one that was taken at construction.

**It separates where from why.** The top frame is where it broke. The last frame is where the chain started. The root cause is usually the frame just above the throw, the one that handed in the value that could not work. Reading the top frame and stopping there is how people end up fixing the symptom.

With **source maps** the trace points back at the code you wrote. A bundled or minified file carries a `//# sourceMappingURL` comment, browser devtools apply it automatically, and Node applies it when you pass `--enable-source-maps`. Without the map you get a position in the build output, which is why the same error looks meaningless in production and obvious in development.

The debugger's call stack panel shows the same frames as the trace, which is why the two never disagree: both are reading the same structure.

Run `node 11-call-site-and-stack-trace/index.js` to watch one function produce two different traces from two call sites.

Almost everything in JavaScript is an object. Arrays are objects with indexes. Functions are objects with a calling ability. Both live in the heap, with a reference on the stack.

```js
let x = 1;
let y = x;
y = 2;
console.log(x); // 1 - a primitive was copied

const o1 = { n: 1 };
const o2 = o1;
o2.n = 2;
console.log(o1.n); // 2 - both names point at the same object

console.log({} === {});  // false - equality compares the reference
console.log(o1 === o2);  // true
```

Where does `push` come from, if an array is just an object? From the prototype chain: `Array.prototype` is itself an object, and every array is linked to it.

```js
const arr = [1, 2, 3];
console.log(typeof arr.map);                    // 'function'
console.log(Object.getPrototypeOf(arr) === Array.prototype); // true
```

The heap stores the object; the stack stores a **reference** to it. That reference is an address in memory, and the language never exposes it.

### Pass by value, pass by reference, and what JavaScript does

JavaScript is **always pass by value**. What gets copied is the value of the variable. For an object, that value is the reference, so the copy points at the same object. The correct name for this is **call by sharing**.

```js
function bump(n) { n = n + 1; }          // a primitive: the copy is changed, not the caller's variable
function mutate(obj) { obj.n = 99; }     // an object: the reference is copied, the object is shared
function reassign(obj) { obj = { n: 0 }; } // reassigning the parameter does not touch the caller

let x = 1;
bump(x);
console.log(x); // 1

const a = { n: 1 };
mutate(a);
console.log(a.n); // 99  - the shared object was changed
reassign(a);
console.log(a.n); // 99  - the caller's reference was not replaced
```

True pass by reference exists in other languages: in C++ `void f(int& x)` and in C# `void F(ref int x)`, assigning to the parameter **does** change the caller's variable. JavaScript has no such mechanism for its own variables, which is why the two lines above behave differently.

**Sources:** [MDN — Memory management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management), [MDN — Execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model), [MDN — Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions), [MDN — Error.prototype.stack](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/stack), [MDN — Call stack](https://developer.mozilla.org/en-US/docs/Glossary/Call_stack), [V8 — Stack trace API](https://v8.dev/docs/stack-trace-api), [Node — --enable-source-maps](https://nodejs.org/api/cli.html#--enable-source-maps), [TC39 — Source map format](https://tc39.es/ecma426/)

---

## 12. The execution context

Every call creates an **execution context** and pushes it on the call stack. It is built in two phases:

1. **Creation** — names are reserved in memory before a single line runs. This is **hoisting**.
2. **Execution** — values are assigned as the lines run.

The context holds three things: the **variable environment**, the **lexical environment** (which carries the scope chain), and **`this`**.

Each of those three is worth knowing by name, because explanations use the words interchangeably and they are not the same thing.

**1. The variable environment** holds the bindings created by `var` and by function declarations.

**2. The lexical environment** holds the bindings created by `let`, `const`, `class` and block scoping. It also carries one more thing, and that extra thing is the whole trick: a reference to the environment it was created inside.

**3. The `this` binding** belongs to the function's environment. It is set by how the function was called, and it is **not** looked up on the chain. That is the one rule that makes `this` feel strange next to every other name in the language.

A **binding** is a name plus the value it currently points at, which is exactly why a closure sees a later write: it holds the binding, not the value. The most famous binding of all is `this`.

```js
console.log(a); // undefined - the name exists, the value does not yet
var a = 1;

console.log(greet()); // 'hi' - a function declaration is hoisted whole
function greet() { return 'hi'; }
```

`let` and `const` are hoisted too, but they are left **uninitialised**. Reading them before the declaration line throws `ReferenceError`, and that window has a name: the **Temporal Dead Zone**.

```js
try { console.log(b); } catch (e) { console.log(e.name); } // 'ReferenceError'
let b = 2;
console.log(b); // 2 - the TDZ ended at the declaration line
```

Before ES6, every variable lived in an **object environment record**: a `var` at global scope was a property of the global object, which meant it was never collected and could overwrite things it should not touch. ES6 added the **declarative environment record**: a private record the global object cannot see. That is also why `let` and `const` respect block scope while `var` does not.

### How the tree builds the environment

The creation phase is not a second pass over the source text. It is a walk over the tree the parser already produced, and it happens once per scope, before any statement in that scope runs.

The walk does one job: for every declaration it finds in that scope, create a **binding** in the environment record and leave it without a value.

- `var` declarations and function declarations go into the **variable environment**
- `let`, `const` and `class` go into the **lexical environment**, uninitialised
- a function declaration also gets its function object at this point, which is why `greet()` works above its own line
- a `let` or `const` binding exists but is marked uninitialised, which is the **temporal dead zone**

Then the execution phase starts, and the same tree is walked again, this time evaluating expressions and assigning values into bindings that already exist.

Two consequences fall out of that, and they are the ones worth keeping:

**Hoisting is not "the code moved to the top".** It is "the tree was read before the code ran". Nothing moved. The binding was created early and the assignment still happens on its own line.

**The shape of the environment is the shape of the tree.** A block is a node, so a block is a scope. A function body is a node, so a function body is a scope. `var` skips block nodes because the walk records it in the nearest function scope instead.

### Which record holds what

This is the part that usually gets hand-waved, so here it is in one table. There is no single thing called "the environment": there are several kinds of **environment record**, and each kind is used in a specific place.

| Record | Where it is used | What it holds |
| --- | --- | --- |
| **Object environment record** | the global scope, and `with` | a real object: each of its properties is a binding, so writing the name writes the property |
| **Declarative environment record** | blocks, function bodies, `catch` parameters | a plain name-to-value map that nothing outside can see |
| **Function environment record** | one call of one function | a declarative record plus `[[ThisValue]]`, `[[NewTarget]]` and the function object itself |
| **Global environment record** | the global scope | a **composite**: an object record for `var` and a declarative record for `let` |
| **Module environment record** | the top level of an ES module | the module's own bindings, declarative |

The composite one answers a question people ask constantly: why does `var x` become `globalThis.x` while `let x` does not? Because the global environment is **two records stacked**, and `var` goes to the object half while `let` goes to the declarative half. (Inside a Node module or an ES module the top level is not the global scope at all, so neither one becomes a `globalThis` property.)

`var` versus `let` inside a function is the same split at a smaller scale. The **variable environment** is where `var` and function declarations go; the **lexical environment** is where `let`, `const` and `class` go. In most execution contexts those two are literally the same record. They separate exactly where a block opens its own scope: a `for` head with `let`, or a `catch` parameter.

```js
var e = 'outer';
try { throw new Error('inner'); } catch (e) {
  console.log(e.message);        // 'inner' - the catch parameter has its own record
}
console.log(e);                  // 'outer' - the var was never touched

let shadow = 'outer';
{ let shadow = 'inner'; console.log(shadow); }   // 'inner'
console.log(shadow);                             // 'outer'
```

The short version: **one record per scope, the kind of record depends on the kind of scope, and `this` lives on the function record instead of in the name map.**

### The outer reference is the scope chain

Every environment record carries an internal link, `[[OuterEnv]]`, pointing at the environment it was created inside. A name that is not found in the current record is looked up in the outer one, then the next, up to the global record. That is the entire scope chain: no magic, one link per environment.

```js
function a() {
  const inA = 'A';
  function b() {
    // nothing called inA here, so the lookup walks out to a's environment
    return inA;
  }
  return b();
}
console.log(a()); // 'A'
```

The link is written into the function when it is **created**, not when it is called. That is why `b` can still reach `inA` after `a` has returned: the environment outlived the call, and `b` is still pointing at it.

### Two different things called "inheritance"

The word gets used for two mechanisms that have nothing in common except the shape of a chain, and that is where most of the confusion about this section comes from. Both are real. Both are called inheritance.

**Scope inheritance.** An environment record's `[[OuterEnv]]` link lets an inner scope reach the outer one. It is a chain of **environments**, it is fixed when the code is **written**, and it resolves **names**.

**Prototype inheritance.** An object's `[[Prototype]]` link lets it reach another object's properties. It is a chain of **objects**, it is consulted at **read time**, and it resolves **properties**.

| | Scope chain | Prototype chain |
| --- | --- | --- |
| the link | `[[OuterEnv]]` on an environment record | `[[Prototype]]` on an object |
| a chain of | environments | objects |
| resolves | names (variables) | properties (keys) |
| decided by | where the code was written | where the object was created, changeable at runtime |

```js
'use strict';

// scope chain: a name, found by walking outward
const outer = 'outer';
function show() { return outer; }
console.log(show());                     // 'outer'

// prototype chain: a property, found by walking up
const animal = { speak() { return 'sound'; } };
const dog = Object.create(animal);
console.log(dog.speak());                // 'sound'
console.log('speak' in dog);             // true - `in` follows the chain
console.log(Object.hasOwn(dog, 'speak'));// false - dog does not own it
```

And the proof that `this` belongs to neither chain:

```js
const obj = { name: 'obj', method() { return this.name; } };
const detached = obj.method;
try { detached(); } catch (e) { console.log(e.name); }  // 'TypeError'
```

`detached` was written inside `obj`, and it can still reach `obj` by name through the scope chain. It cannot reach `obj` through `this`, because `this` is set by the call and `detached()` has no receiver.

So when someone says a closure "inherits" the outer scope, they mean the first chain. When someone says a class "inherits" from its parent, they mean the second. Same word, different machinery, and saying which one you mean is the whole answer.

**Sources:** [MDN — `let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let), [MDN — JavaScript execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)

---

## 13. Scope and the scope chain

The title of this section contains the word **lexical**, and it is the word people repeat most without being able to define. It gets its own explanation further down, once the scope chain makes sense. For now, hold one idea: it has to do with **where the code is written**.

**Scope** is how the language decides which data a piece of code can see. There are three kinds: **global**, **function**, and (since ES6) **block**.

**Lexical scoping** means the scope is decided by where you wrote the code, not by who called it: the braces define the boundary, and the parser records it in the AST.

The **scope chain** is the list of environments from the current one up to the global one. A lookup walks **upward only**. If it reaches the top without finding the name, you get `ReferenceError`.

```js
const globalValue = 'global';

function outer() {
  const outerValue = 'outer';
  function inner() {
    return [globalValue, outerValue, typeof innerValue].join(' / ');
  }
  return inner();
}
console.log(outer()); // 'global / outer / undefined'
```

### What "lexical" actually means

**Lexical** comes from *lexicon*: the words of a language. In programming it means **related to the text of the source code itself**.

So **lexical scope** means the scope is decided by where the code is **written**, at parse time, by reading the text. The alternative is **dynamic scope**, where the scope would be decided by who **calls** the function, at run time. JavaScript is lexically scoped, and that single decision explains almost everything else in this section:

| Phrase | What the word is doing |
| --- | --- |
| lexical scope | the scope comes from the source text, not the call site |
| lexical environment | the record holding the variables of one lexical scope |
| lexical `this` | `this` comes from where the arrow was written, not from the call |
| lexical declaration | `let`, `const`, `class`: block-scoped, hoisted but uninitialised |

The cleanest proof is a function reading a variable it never received, purely because of where it was written:

```js
const outer = 'outer';
function show() { return outer; }
function caller() { const outer = 'shadowed'; return show(); }
console.log(caller());   // 'outer'
```

`show` was written next to `outer`, so it reads that one. If JavaScript were dynamically scoped, it would have read the `outer` inside `caller`.

A function that keeps its scope after the outer call returns is a **closure**: it holds the variables, not a copy of their values.

```js
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const first = makeCounter();
const second = makeCounter();
console.log(first(), first(), first()); // 1 2 3
console.log(second());                  // 1 - a separate closure
```

`var` and `let` behave differently inside a loop, for the same reason:

```js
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
console.log(withVar()); // [ 3, 3, 3 ] - one binding, shared
console.log(withLet()); // [ 0, 1, 2 ] - one binding per iteration
```

The environments themselves live in the heap, because they are objects, and because the garbage collector has to be able to see them.

### What a closure actually is

In the specification every function object carries an internal slot called `[[Environment]]`: a reference to the lexical environment that was current when the function was created. A closure is not a special kind of function. Every function in JavaScript is a closure; a closure becomes visible when the function is called somewhere other than where it was created.

Two consequences follow directly:

- The function holds a **reference** to the environment record, not a copy of the values in it. If the outer code writes to the variable after the function is created, the function sees the new value.
- Each **call** to the outer function creates a **new** environment record. Two counters made by the same `makeCounter` therefore share nothing.

```js
function makeReader() {
  let value = 1;
  const read = () => value;
  value = 2;                 // written after the closure was created
  return read;
}
console.log(makeReader()()); // 2 - it reads the binding, not a snapshot
```

### Why the loop trap happens

`var` is function-scoped: the loop body creates no binding, so all three arrow functions close over **the same** `i`. It is also the one keyword you can declare twice in the same scope without an error, and the one that writes itself onto the global object, which is why nothing in this repo uses it outside a demonstration. By the time they are called the loop has finished and `i` is `3`.

`let` is block-scoped, and the specification creates **a new binding for each iteration** of the loop, so each closure gets its own `i`.

Before `let`, the fix was an extra function call, because a function call is what creates a new environment:

```js
function withIife() {
  const fns = [];
  for (var i = 0; i < 3; i++) {
    fns.push((function (captured) {
      return () => captured;
    })(i));
  }
  return fns.map(f => f());
}
console.log(withIife()); // [ 0, 1, 2 ]
```

### Closures and memory

A closure keeps its **whole** environment alive, not only the variables it reads. V8 optimises the unused parts away in many cases, but you cannot rely on that, and the classic leak in front-end code has exactly this shape: an event listener keeps a closure, the closure keeps a DOM node, and the node keeps a subtree that was already removed from the page.

The fix is the same every time: remove the listener, clear the timer, or drop the reference when the work is done.

### Closures are how JavaScript does encapsulation

The module pattern predates `class` by years and it is still the most common way to keep state private:

```js
const counter = (() => {
  let count = 0;                        // not reachable from outside
  return {
    increment() { return ++count; },
    get value() { return count; }
  };
})();

counter.increment();
counter.increment();
console.log(counter.value);             // 2
console.log('count' in counter);        // false
```

`#private` fields in a class are the newer syntax for the same intent. The mechanism underneath is still a scope that nothing outside can reach.

### Closures in React

A `useEffect` with an empty dependency array captures the values from the render it ran in. Reading state inside it later gives the value from that render, not the current one. That is called a **stale closure**, and it is the same mechanism as the loop trap above: the function kept the environment it was created in. The dependency array is what tells React to give you a new closure.

**Sources:** [MDN — Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures), [MDN — Closures guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures), [javascript.info — Closure](https://javascript.info/closure)

**Source:** [MDN — Memory management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management)

---

## 14. Memory management

Three steps: **allocate**, **use**, **release**.

- The stack releases primitives automatically when the execution context is popped.
- The heap releases objects through the garbage collector, once nothing references them.
- Globals are never released while the page is alive, which is exactly why globals are a memory problem and not only a design problem.

**Source:** [MDN — Memory management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management)

---

## 15. `this` and `arguments`

`this` is a special variable pointing at the object the current code is working for. Every execution context has one, and **how the function was called** decides what it is.

| How it is called | What `this` is |
| --- | --- |
| `obj.method()` | `obj` |
| plain `fn()` in sloppy mode | the global object |
| plain `fn()` in strict mode | `undefined` |
| `fn.call(x)` / `fn.apply(x)` / `fn.bind(x)` | `x` |
| `new Fn()` | the new object being created |
| arrow function | no `this` of its own: it inherits from where it was written |

```js
'use strict';
const obj = { name: 'obj', regular() { return this.name; } };

console.log(obj.regular());              // 'obj'
const detached = obj.regular;
try { detached(); } catch (e) { console.log(e.name); }  // 'TypeError'
console.log(obj.regular.call({ name: 'other' }));       // 'other'
```

An arrow exists precisely because the old workaround was ugly:

```js
// before: keep a reference to the outer this
const self = this;
setTimeout(function () { console.log(self.value); }, 0);

// after
setTimeout(() => console.log(this.value), 0);
```

That is what **lexical `this`** means: the arrow does not take `this` from how it is called, it takes the `this` of the place it was written. It has no `this` binding of its own, so there is nothing for `call`, `apply` or `bind` to override.

```js
'use strict';
const counter = {
  count: 0,
  broken() { let seen; [1].map(function () { seen = this; }); return seen; },
  fixed()  { let seen; [1].map(() => { seen = this; }); return seen; }
};
console.log(counter.broken() === undefined);   // true  - a regular function gets its own this
console.log(counter.fixed() === counter);      // true  - the arrow keeps the method's this

const obj = { n: 1 };
const arrow = () => obj.n;
console.log(arrow.call({ n: 2 }));             // 1 - call cannot rebind an arrow
```

`arguments` is the older cousin: an array-**like** object holding the arguments of a regular function. It has `length` and indexes, but it is not an array, because it does not inherit from `Array.prototype`.

```js
function list() {
  return [Array.isArray(arguments), arguments.length, typeof arguments.map];
}
console.log(list('a', 'b', 'c')); // [ false, 3, 'undefined' ]
```

Arrow functions have neither `this` nor `arguments` of their own.

**Source:** [MDN — `this`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)

---

## 16. Tasks, microtasks, and why promises skip the line

There are **two** queues, not one.

- **Microtasks**: promise callbacks, `queueMicrotask`, the code after an `await`.
- **Macrotasks**: timers, I/O, user events.

After every task, the engine drains the microtask queue **until it is empty**, including microtasks queued while draining. Nothing else runs in between: no timer, no render, no input. The whole train leaves the station before anything else moves.

```js
console.log('1 sync');
setTimeout(() => console.log('5 setTimeout 0'), 0);
Promise.resolve().then(() => console.log('3 promise'));
queueMicrotask(() => console.log('4 queueMicrotask'));
console.log('2 sync end');

// 1, 2, 3, 4, 5
```

### Why it is a queue of its own

Three answers, from the plain one to the technical one.

**1. The practical reason.** A promise callback usually finishes work the app already depends on: the data behind a screen, the result of a save, the value a component is waiting for. Timers and I/O are "next task" work. If promise callbacks waited behind them, a queued timer could run before the promise that should have settled first, and the app would observe a half-updated state. That is a bug, not a slow page.

**2. What the spec actually says.** ECMAScript does not use the word "microtask" at all. It defines **jobs** and a **job queue**, and a settled promise enqueues a `PromiseJobs` job through `HostEnqueuePromiseJob`. The host — HTML in the browser — decides when to drain it: at a **microtask checkpoint**, performed when the stack is empty, after each task and after each callback. So "microtask queue" is the host's name for the spec's job queue, and the draining rule comes from the host, not the language.

**3. The design intent.** A microtask is "make something async without taking the penalty of a whole new task". A new task is a yield point: the browser may render, run another task, or deliver input in between. A microtask is an async continuation with no yield in the middle. That buys three guarantees at once:

- **run-to-completion**: a batch of promise reactions is atomic with respect to other tasks, so nothing observes the batch half-applied
- **no paint in the middle**: state updated in a microtask is visible before the next render, so the user never sees the intermediate frame
- **a clean call stack**: the handler runs after the current call stack unwinds, so a long promise chain does not grow it

And the cost is the same property seen from the other side: no yield means no escape. A microtask that keeps queueing microtasks never lets the queue empty, and rendering, timers and input all stop.

```js
let state = { clicks: 0, label: 'idle' };

state = { ...state, clicks: 1 };
Promise.resolve().then(() => {
  state = { ...state, label: 'updated in the microtask' };
  console.log('3 microtask set the label');
});
setTimeout(() => console.log('4 timer saw label =', state.label), 0);
console.log('1 handler finished, label =', state.label);
console.log('2 sync after the handler');

// 1, 2, 3, then 4 sees the finished state
```

The last line is the argument: by the time any other task observes the app, the promise has finished its work.

**The cost.** The same rule is a hazard. A microtask that queues another microtask never lets the queue empty, so timers never run and the page never renders.

```js
let count = 0;
let timerFired = false;
setTimeout(() => { timerFired = true; }, 0);

function spin() {
  if (++count < 200000) Promise.resolve().then(spin);
  else console.log('stopped after', count, 'microtasks, timer fired?', timerFired);
}
Promise.resolve().then(spin);

// stopped after 200000 microtasks, timer fired? false
```

**Sources:** [ECMAScript — Jobs and job queues](https://tc39.es/ecma262/#sec-jobs), [HTML spec — perform a microtask checkpoint](https://html.spec.whatwg.org/multipage/webappapis.html#perform-a-microtask-checkpoint), [MDN — Microtask guide](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide), [MDN — Microtasks in depth](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide/In_depth), [Jake Archibald — Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/), [javascript.info — Microtask queue](https://javascript.info/microtask-queue)

---

## Quick questions

Questions that came up while writing this, answered short. Each one points to the section that goes into it properly.

- **What does "lexical" actually mean?** Scope decided by where the code is written, not by who calls it. → [§13](#13-scope-and-the-scope-chain)
- **What is inside an execution context?** A variable environment, a lexical environment and a `this` binding. → [§12](#12-the-execution-context)
- **Which record holds which binding?** `var` goes to the variable environment, `let` and `const` to the lexical one, and the global environment is both stacked. → [§12](#12-the-execution-context)
- **Is the outer reference the same as inheritance in JavaScript?** No. The scope chain is environments resolving names; the prototype chain is objects resolving properties. → [§12](#12-the-execution-context)
- **Why does a closure still see its variables after the outer call returned?** Because it holds the environment itself, not a copy of the values. → [§13](#13-scope-and-the-scope-chain)
- **What is OOP, and what are the four pillars?** Encapsulation, abstraction, inheritance, polymorphism. → [§3](#3-prototype-based-object-oriented)
- **Which pillar carries front-end work?** Encapsulation: props are a public API, a hook is a closure. → [§3](#3-prototype-based-object-oriented)
- **What are the four ways to do OOP in JavaScript?** A factory function, a constructor with `new`, a `class`, and `Object.create`. → [§3](#3-prototype-based-object-oriented)
- **Which one is actually used?** `class` in the ecosystem, factory functions in React and Vue 3 application code. → [§3](#3-prototype-based-object-oriented)
- **Why is the same word "stack" used for two different things?** The stack is memory, the call stack is control. → [§11](#11-the-engine-stack-and-heap)
- **What is a call site, and what is a stack trace?** The call site is where the call is written (file, line, column). The trace is a snapshot of the frames that were on the stack, taken when the error was created, not when you read it. → [§11](#11-the-engine-stack-and-heap)
- **Is JavaScript pass by reference?** No: always pass by value, and for an object the value is the reference, which is called call by sharing. → [§11](#11-the-engine-stack-and-heap)

### What I changed my mind about

| What I used to say | What I say now | Settled by |
| --- | --- | --- |
| "the most used thing in JS is `class`" | the library layer is class-based, the application layer in React and Vue 3 is function-based, and Angular is the exception | [MDN — Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) |
| "encapsulation does abstraction and makes a public API" | abstraction is the goal, encapsulation is the mechanism, the public API is the result | [MDN — Private elements](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements) |
| "the stack" for both things | **the stack** is memory, **the call stack** is control | [MDN — Execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model) |
| "pass by reference" | always pass by value; for an object the value copied is the reference, which is called **call by sharing** | [MDN — Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions) |

### What is my opinion, not a fact

Two claims in here are judgement, and I would rather mark them as judgement than dress them up as facts:

- **Encapsulation is the pillar that matters most in front-end work.** Everything you ship is a boundary: props are a public API, a hook is a closure, a module exports three names and hides forty.
- **Inheritance is the weakest of the four here.** The one `extends` I actually write is an error class.

A claim with no source should look like a claim with no source. That is the rule this repo runs on.

---

## Run the demos

Every folder holds an `index.js` that prints the proof, an `output.txt` with the real output, and a `README.md` with the question and the answer.

```
node 01-hoisting-and-tdz/index.js
node 02-execution-context-and-call-stack/index.js
node 03-scope-chain-and-closures/index.js
node 04-this-and-arguments/index.js
node 05-classes-vs-prototypes/index.js
node 06-stack-heap-and-references/index.js
node 07-event-loop-and-microtasks/index.js
node 08-dynamic-typing-and-coercion/index.js
node 09-microtasks-in-depth/01-drain-to-empty.js
node 09-microtasks-in-depth/02-why-microtasks.js
node 09-microtasks-in-depth/03-starvation.js
node 10-oop-four-ways/index.js
node 11-call-site-and-stack-trace/index.js
```

No install, no dependencies, Node 18 or newer.

## Resources

Every section ends with its own sources, and every demo folder carries the same references, so a claim can be checked from wherever you are reading. Nothing here is stated without one.

### JavaScript language reference

- [MDN — JavaScript execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)
- [MDN — Memory management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management)
- [MDN — Inheritance and the prototype chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain)
- [MDN — `this`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)
- [MDN — `let` and the Temporal Dead Zone](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)
- [MDN — Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)
- [MDN — Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)
- [MDN — Private elements](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements)
- [MDN — `Object.create()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/create)
- [MDN — Arrow function expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [MDN — Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures)

### Runtime, engine and event loop

- [MDN — Using microtasks in JavaScript with queueMicrotask()](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide)
- [MDN — In depth: Microtasks and the JavaScript runtime environment](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide/In_depth)
- [ECMAScript — Jobs and job queues](https://tc39.es/ecma262/#sec-jobs)
- [HTML spec — perform a microtask checkpoint](https://html.spec.whatwg.org/multipage/webappapis.html#perform-a-microtask-checkpoint)
- [javascript.info — Microtask queue](https://javascript.info/microtask-queue)
- [Jake Archibald — Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)
- [V8 — Sparkplug](https://v8.dev/blog/sparkplug)
- [V8 — Maglev](https://v8.dev/blog/maglev)

### Stack traces and tooling

- [MDN — Error.prototype.stack](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/stack)
- [MDN — Call stack](https://developer.mozilla.org/en-US/docs/Glossary/Call_stack)
- [V8 — Stack trace API](https://v8.dev/docs/stack-trace-api)
- [Node — --enable-source-maps](https://nodejs.org/api/cli.html#--enable-source-maps)
- [TC39 — Source map format](https://tc39.es/ecma426/)
