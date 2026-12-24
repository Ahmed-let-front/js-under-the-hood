'use strict';

const obj = {
  name: 'obj',
  regular() {
    return this.name;
  },
};

// 1. a method call sets this to the object before the dot
console.log('1 method call:', obj.regular());

// 2. a detached function loses the object; in strict mode this is undefined
const detached = obj.regular;
try {
  detached();
} catch (err) {
  console.log('2 detached in strict mode:', err.name);
}

// 3. call and apply set this explicitly
console.log('3 call with another object:', obj.regular.call({ name: 'other' }));
console.log('4 bind keeps it:', obj.regular.bind({ name: 'bound' })());

// 5. new creates a fresh object and points this at it
function Person(name) {
  this.name = name;
}
const person = new Person('Ahmed');
console.log('5 new:', person.name);

// 6. an arrow has no this of its own, it inherits from where it was written
const counterObj = {
  name: 'counter',
  run() {
    return [1].map(() => this.name)[0];
  },
};
console.log('6 arrow inherits:', counterObj.run());

// 7. arguments is an array-like object, not an array
function listArgs() {
  return [Array.isArray(arguments), arguments.length, typeof arguments.map];
}
console.log('7 arguments:', listArgs('a', 'b', 'c').join(' / '));

// 8. arrows have no arguments of their own, they see the outer one
function outerArgs() {
  const arrow = () => typeof arguments;
  return arrow();
}
console.log('8 arrow inside a function:', outerArgs(1, 2));
