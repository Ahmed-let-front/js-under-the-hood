# 06 - Where does the object live, and why does changing a copy change the original?

**Q:** I said the stack holds primitives and references and the heap holds objects. What does that explain?

**A:** It explains copying and equality. A primitive is copied by value, so two variables are independent. An object is reached through a reference, so two variables can point at the same object, and `===` compares the reference rather than the contents.

**What the demo proves**
- Changing a copied primitive leaves the original alone.
- Changing an object through one name is visible through the other.
- Two empty objects are not equal, but two names for the same object are.
- Passing an object into a function passes the reference, so mutations inside are visible outside. Reassigning the parameter is not.

**Correction:** the heap does not give each object a hash. The stack holds a reference, which is an address in memory, and the language never exposes it. `===` is the closest you get to observing it.

**Run:** `node 06-stack-heap-and-references/index.js`
