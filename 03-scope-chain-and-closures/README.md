# 03 - Why does a returned function still remember its variables?

**Q:** The outer function finished and its context was popped, so how does the inner function still see `count`?

**A:** Because the function carries the scope it was created in, not a copy of the values in it. That pair, function plus its scope, is a closure. The variables live as long as something can still reach them, so the context leaving the stack does not delete them.

In the specification the function object holds an internal slot, `[[Environment]]`, pointing at the lexical environment that was current when the function was created. That is the whole trick: a closure is not a special kind of function, it is a normal function whose environment outlived the call.

**What the demo proves**
- A counter keeps counting after the factory returned.
- Two counters from the same factory do not share state: separate calls, separate environments.
- A closure reads the **binding**, not a snapshot, so a write after it was created is visible to it.
- `var` in a loop shares one binding, so all three closures print the same final value.
- `let` in a loop creates a binding per iteration, so each closure keeps its own.
- A closure keeps its whole environment alive, which is also how it leaks memory when nothing releases it.
- The same mechanism is how the module pattern hides state: a scope nothing outside can reach.
- The chain is searched upward only: `inner` can read `outer`, never the other way around.

**Run:** `node 03-scope-chain-and-closures/index.js`
