'use strict';

// A class does not copy anything into the instance.
// The instance holds a reference to its prototype, and lookups walk that chain.

class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return this.name + ' speaks';
  }
}

class Dog extends Animal {}

const dog = new Dog('rex');
console.log('1 inherited method:', dog.speak());
console.log('2 own properties only:', JSON.stringify(Object.keys(dog)));
console.log('3 is speak an own property?', Object.hasOwn(dog, 'speak'));
console.log('4 Dog.prototype is the direct prototype:', Object.getPrototypeOf(dog) === Dog.prototype);
console.log('5 Animal.prototype is one step up:', Object.getPrototypeOf(Dog.prototype) === Animal.prototype);

// The link is live: changing the prototype changes every existing instance
function Proto() {}
Proto.prototype.hello = () => 'hello from the prototype';
const a = new Proto();
console.log('6 before change:', a.hello());
Proto.prototype.hello = () => 'changed on the prototype';
console.log('7 after change:', a.hello());
delete Proto.prototype.hello;
console.log('8 after delete:', typeof a.hello);

// Arrays and functions are objects too, and their methods come from the chain
const arr = [1, 2, 3];
console.log('9 array method from the chain:', typeof arr.map, Array.isArray(arr));
