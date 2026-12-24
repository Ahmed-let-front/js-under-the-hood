'use strict';

// Primitives are copied. Objects are shared through a reference.

let x = 1;
let y = x;
y = 2;
console.log('1 primitive copy:', x, y);

const o1 = { n: 1 };
const o2 = o1;
o2.n = 2;
console.log('2 shared object:', o1.n, o2.n);

const arr1 = [1, 2];
const arr2 = arr1;
arr2.push(3);
console.log('3 shared array:', arr1.length, arr2.length);

// Equality for objects compares the reference, not the contents
console.log('4 two empty objects are not equal:', {} === {});
console.log('5 same reference is equal:', o1 === o2);

// Passing an object into a function passes the reference
function mutate(obj) {
  obj.n = 99;
}
mutate(o1);
console.log('6 mutated from inside the function:', o1.n);

// Reassigning the parameter does not touch the caller
function reassign(obj) {
  obj = { n: 0 };
  return obj.n;
}
console.log('7 reassigned inside:', reassign(o1), 'caller still has:', o1.n);

// Objects with no reference left are what the garbage collector can reclaim
let temp = { big: 'data' };
temp = null;
console.log('8 after dropping the last reference:', temp);
