# 05 - Does a class copy its parent into the object?

**Q:** I said a class copies the properties into the instance, like copy-paste. Is that right?

**A:** No. Nothing is copied. The instance holds a reference to its class, and a method lookup walks that reference. The difference from prototypes is not copying versus sharing, it is **when the link is fixed and whether it can change at runtime**.

**What the demo proves**
- The instance owns only `name`. `speak` is not an own property, it is found on the chain.
- `Dog.prototype` sits between the instance and `Animal.prototype`.
- Changing a method on the prototype changes it for every existing instance, immediately. Deleting it removes it from all of them.
- Arrays and functions are objects too, and their methods (`map`, `push`) come from the same chain.

**Run:** `node 05-classes-vs-prototypes/index.js`
