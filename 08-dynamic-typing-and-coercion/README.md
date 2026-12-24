# 08 - Is "dynamic" the same as "loosely typed"?

**Q:** I said dynamic means loosely typed. Same thing?

**A:** No, two different properties:

- **Dynamic typing**: types are checked at runtime, and a variable can hold different types over its life.
- **Weak typing**: the language converts between types implicitly when an operator needs another type.

JavaScript has both. Python is dynamic and strongly typed, so the two are not the same thing.

**What the demo proves**
- The type follows the value: `number`, then `string`, on the same variable.
- `1 + '1'` is `'11'`, `'1' - 1` is `0`: the operator decides the coercion.
- `0 == ''` is `true`, `'' == '0'` is `false`: coercion is not transitive.
- `null == 0` is `false` but `null == undefined` is `true`.
- `NaN === NaN` is `false`, and `Object.is(NaN, NaN)` is `true`.

**About JIT and the AST:** the parser builds the AST from the source; it fixes structure, names and operator precedence. It does **not** decide the type of a variable, because in JavaScript the type lives on the value at runtime. That is also why a function optimised for numbers has to be deoptimised when it starts receiving strings. Watch it with `node --trace-opt --trace-deopt index.js`.

**Run:** `node 08-dynamic-typing-and-coercion/index.js`
